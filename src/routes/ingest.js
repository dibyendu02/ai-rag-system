import express from "express";
import { chunkText } from "../services/chunker.js";
import { embedText } from "../services/embeddings.js";
import { addEmbedding } from "../services/vectorStore.js";


const router = express.Router();

// Simulated document ingestion
router.post("/ingest", async (req, res) => {
  const { documentText } = req.body;

  if (!documentText || documentText.length < 50) {
    return res.status(400).json({
      error: "Document too short or missing"
    });
  }

  const chunks = chunkText(documentText);

  for (const chunk of chunks) {
    const embedding = await embedText(chunk);
    addEmbedding({ text: chunk, embedding });
  }


    res.json({
    message: "Document ingested & embedded",
    totalChunks: chunks.length
    });

});

export default router;
