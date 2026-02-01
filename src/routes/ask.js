import express from "express";
import { embedText } from "../services/embeddings.js";
import { similaritySearch } from "../services/vectorStore.js";
import { buildRagPrompt } from "../services/promptBuilder.js";
import { callLLM } from "../services/llm.js";
import { decidePipeline } from "../services/agent.js";
import { postProcess } from "../utils/guardrails.js";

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
    const decision = decidePipeline(retrievedChunks);
    if (decision === "DIRECT") {

        const directPrompt = `
        Answer the following question clearly and concisely.
        Limit your answer to 2-3 sentences.
        Avoid unnecessary detail.

        Question:
        ${question}
        `;
        const answer = await callLLM(directPrompt);
        return res.json({ answer, pipeline: "direct" });
    }

    if (retrievedChunks.length === 0) {
        return res.json({
            answer: "I don't have enough information to answer that."
        });
    }

    // 3. Build RAG prompt
    const prompt = buildRagPrompt(retrievedChunks, question);

    // 4. Call LLM
    const answer = await callLLM(prompt);

    const processed = postProcess(answer);

    res.json({
        answer: processed.message,
        pipeline: "rag"
    });
});

export default router;
