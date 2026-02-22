# AI RAG System

A lightweight Retrieval-Augmented Generation (RAG) API built with Node.js, Express, Google Gemini, and Pinecone.

This project ingests text into a vector store, retrieves relevant context for user questions, and dynamically chooses between:
- `RAG` pipeline for context-grounded answers
- `DIRECT` pipeline for fallback direct responses when retrieval confidence is low

## Tech Stack

- Node.js + Express
- Google Gemini (`gemini-embedding-001`, `gemini-2.5-flash`)
- Pinecone vector database

## Project Structure

```text
src/
  routes/
    ingest.js        # Ingestion endpoints
    ask.js           # Question-answering endpoint
  services/
    embeddings.js    # Gemini embeddings
    llm.js           # Gemini generation
    pinecone.js      # Pinecone client + namespace
    vectorStore.js   # Upsert/query vector records
    chunker.js       # Text chunking logic
    promptBuilder.js # RAG prompt construction
    agent.js         # Pipeline decision (RAG vs DIRECT)
  utils/
    guardrails.js    # Basic response safety/post-processing
  server.js          # API bootstrap
```

## Prerequisites

- Node.js 18+
- Pinecone account and index
- Google Gemini API key

## Environment Variables

Copy `.env.example` to `.env` and fill values:

```bash
cp .env.example .env
```

Required:
- `GEMINI_API_KEY`
- `PINECONE_API_KEY`
- `PINECONE_INDEX`

Also present in `.env.example`:
- `PINECONE_ENVIRONMENT` (currently not used directly in code)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

Server runs at:
- `http://localhost:3000`

## API Endpoints

### Health Check

```http
GET /health
```

### LLM Smoke Test

```http
GET /test-llm
```

### Ingest Local File (`ai_overview.txt`)

```http
POST /api/ingest-file
```

### Ingest Raw Document

```http
POST /api/ingest
Content-Type: application/json
```

Body:

```json
{
  "documentText": "Your long source text (minimum 50 characters)"
}
```

### Ask a Question

```http
POST /api/ask
Content-Type: application/json
```

Body:

```json
{
  "question": "What is retrieval-augmented generation?"
}
```

Response includes:
- `answer`
- `pipeline` (`rag` or `direct`)

## Quick Test (cURL)

```bash
curl -X POST http://localhost:3000/api/ingest-file

curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"Summarize the ingested document in 2 lines."}'
```

## Notes

- The ingestion route chunks text before embedding and upserting into Pinecone.
- The ask route retrieves top matches and applies a score threshold to pick `RAG` or `DIRECT` mode.
- Basic guardrails post-process responses for short/unsafe outputs.

## License

ISC
