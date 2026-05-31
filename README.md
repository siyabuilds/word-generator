# Word Generator

A production-ready Next.js reference architecture demonstrating how to integrate OpenAI Structured Outputs with resilient database caching. While the domain is intentionally simple, the project demonstrates production-focused engineering concerns including schema-validated AI responses, persistent caching, connection management, and graceful degradation strategies.

## Tech Stack

- **Framework**: Next.js 16 (App Router) / React 19
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI SDK with Structured Outputs
- **Validation**: Zod (for both API parameters and LLM schemas)
- **Styling**: Tailwind CSS v4

## Notable Architecture & Features

- **Schema-Validated AI Responses**: Uses Zod and OpenAI Structured Outputs to guarantee type-safe, predictable model responses.
- **Persistent Response Cache**: Stores generated words in MongoDB to reduce API costs and improve latency.
- **Connection Lifecycle Management**: Reuses Mongoose connections safely across serverless executions and development hot reloads.
- **Graceful Degradation**: Falls back to a local dictionary dataset when external AI services are unavailable.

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
