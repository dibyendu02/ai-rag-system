import "dotenv/config";
import express from "express";
import { callLLM } from "./services/llm.js";


const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/test-llm", async (req, res) => {
  const output = await callLLM("Explain AI pipelines in one sentence.");
  res.json({ output });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
