import express from "express";
import { chunkText } from "../services/chunker.js";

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

  res.json({
    message: "Document ingested",
    totalChunks: chunks.length,
    sampleChunk: chunks[0]
  });
});

export default router;
