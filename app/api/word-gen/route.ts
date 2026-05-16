import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import mongoose from "mongoose";
import { z } from "zod";
import { zodResponseFormat } from "openai/helpers/zod";
import { connectDB } from "@/lib/mongodb";
import wordsData from "./words.json";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Setup Mongoose Schema and Model
const wordSchema = new mongoose.Schema({
  word: { type: String, unique: true },
  definition: String,
  usage: String,
});

// Use existing model if already compiled (to prevent OverwriteModelError in serverless environments)
const WordModel = mongoose.models.Word || mongoose.model("Word", wordSchema);

// Schema for input validation
const querySchema = z.object({
  length: z.coerce.number().min(1).max(50),
});

// Schema for OpenAI Structured Outputs & Local Typing
const DictionaryResponseSchema = z.object({
  word: z.string(),
  definition: z.string(),
  usage: z.string(),
});

type DictionaryResponse = z.infer<typeof DictionaryResponseSchema>;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const parsed = querySchema.safeParse({
    length: searchParams.get("length"),
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid length parameter", details: parsed.error.format() }, { status: 400 });
  }

  const length = parsed.data.length;

  const wordsObj = wordsData as Record<string, string[]>;
  const wordsOfLength = wordsObj[length.toString()];

  if (!wordsOfLength || wordsOfLength.length === 0) {
    return NextResponse.json({ error: `No words found of length ${length}` }, { status: 404 });
  }

  // Pick a random word from the JSON file
  const randomWord = wordsOfLength[Math.floor(Math.random() * wordsOfLength.length)];

  // Check the database for cached definitions first
  try {
    if (process.env.MONGODB_URI) {
      await connectDB();
      const existingWord = await WordModel.findOne({ word: randomWord });
      if (existingWord) {
        return NextResponse.json({
          word: existingWord.word,
          definition: existingWord.definition,
          usage: existingWord.usage,
          length,
          generatedAt: new Date().toISOString(),
          source: "mongodb",
        });
      }
    }
  } catch (dbError) {
    console.warn("DB check failed, proceeding to OpenAI:", dbError);
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      response_format: zodResponseFormat(DictionaryResponseSchema, "dictionary_response"),
      messages: [
        {
          role: "system",
          content: `You are a helpful dictionary assistant. Provide the definition and usage for the requested word.`,
        },
        {
          role: "user",
          content: `Define the word: "${randomWord}"`,
        },
      ],
    });

    const responseContent = completion.choices[0]?.message?.content;
    if (!responseContent) {
      throw new Error("No response from OpenAI");
    }

    const aiData: DictionaryResponse = JSON.parse(responseContent);

    // Save newly generated definition to database, with upsert to prevent duplicates
    if (process.env.MONGODB_URI) {
      try {
        await connectDB();
        await WordModel.updateOne(
          { word: aiData.word },
          aiData,
          { upsert: true }
        );
      } catch (dbError) {
        console.error("MongoDB save error:", dbError);
      }
    }

    return NextResponse.json({
      ...aiData,
      length,
      generatedAt: new Date().toISOString(),
      source: "openai",
    });
  } catch (error) {
    console.error("OpenAI error, using fallback:", error);
    // Return a fallback response to improve failure resilience
    return NextResponse.json({ 
      word: randomWord, 
      definition: "Definition unavailable", 
      usage: "Usage unavailable",
      length,
      generatedAt: new Date().toISOString(),
      source: "fallback"
    }, { status: 200 });
  }
}