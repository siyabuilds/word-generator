# Word Generator

A robust full-stack Next.js application designed to generate and persist dictionary words dynamically. It leverages the OpenAI API for structured word generation and MongoDB for persistence, with fallback mechanics for offline resilience.

## Tech Stack

- **Framework**: Next.js 16 (App Router) / React 19
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI SDK with Structured Outputs
- **Validation**: Zod (for both API parameters and LLM schemas)
- **Styling**: Tailwind CSS v4

## Notable Architecture & Features

- **Strict Type Verification**: Uses Zod alongside `openai/helpers/zod` to enforce typed, structured JSON responses from the model. 
- **Persisted Caching**: Generated responses are cached in MongoDB to prevent redundant LLM latency/costs and enforce a unique constraint on generated words.
- **Serverless Resilience**: Reuses Mongoose connection pooling efficiently to avoid `OverwriteModelError` and leaking connections during fast-refresh or serverless spins.
- **Local Fallback**: Includes a static `words.json` dictionary fallback to preserve core operations in the event of upstream API rate limits, outages, or missing credentials.

## Environment Variables

Before running the application, ensure you have an active MongoDB instance and OpenAI API access.

Create a `.env.local` file at the root directory and populate it with the following parameters:

```bash
MONGODB_URI="mongodb://... (your connection string)"
OPENAI_API_KEY="sk-... (your API key)"
```

## Setup & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/siyabuilds/word-generator
   cd word-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   The application will be accessible at `http://localhost:3000`.
