import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { chunkText } from "../services/chunker.js";
import { embedText } from "../services/embeddings.js";
import { addEmbedding } from "../services/vectorStore.js";


const router = express.Router();

// Needed because you're using ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ingest from file
router.post("/ingest-file", async (req, res) => {
  try {
    const filePath = path.join(__dirname, "../../ai_overview.txt");

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found" });
    }

    const documentText = fs.readFileSync(filePath, "utf-8");

    const chunks = chunkText(documentText);

    for (const chunk of chunks) {
      const embedding = await embedText(chunk);

      console.log("Chunk:", chunk);
      console.log("Embedding:", embedding);
      
      await addEmbedding({ text: chunk, embedding });
    }

    res.json({
      message: "File ingested & embedded",
      totalChunks: chunks.length
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to ingest file" });
  }
});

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
    await addEmbedding({ text: chunk, embedding });
  }


    res.json({
    message: "Document ingested & embedded",
    totalChunks: chunks.length
    });

});

export default router;
