import express from "express";
import { embedText } from "../services/embeddings.js";
import { similaritySearch } from "../services/vectorStore.js";
import { buildRagPrompt } from "../services/promptBuilder.js";
import { callLLM } from "../services/llm.js";

const router = express.Router();

router.post("/ask", async (req, res) => {
  const { question } = req.body;

  if (!question || question.length < 5) {
    return res.status(400).json({
      error: "Question too short or missing"
    });
  }

  // 1. Embed user query
  const queryEmbedding = await embedText(question);

  // 2. Retrieve relevant chunks
  const retrievedChunks = similaritySearch(queryEmbedding, 3);

  console.log("Retrieved Chunks:", retrievedChunks);

  if (retrievedChunks.length === 0) {
    return res.json({
      answer: "I don't have enough information to answer that."
    });
  }

  // 3. Build RAG prompt
  const prompt = buildRagPrompt(retrievedChunks, question);

  // 4. Call LLM
  const answer = await callLLM(prompt);

  res.json({
    answer,
    sources: retrievedChunks.map(c => ({
      score: c.score
    }))
  });
});

export default router;
