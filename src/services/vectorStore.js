import namespace from "./pinecone.js";
import crypto from "crypto";

export async function addEmbedding({ text, embedding }) {
  await namespace.upsert({
    records: [
      {
        id: crypto.randomUUID(),
        values: embedding,
        metadata: { text }
      }
    ]
  });
}

export async function similaritySearch(queryEmbedding, topK = 3) {
  const result = await namespace.query({
    vector: queryEmbedding,
    topK,
    includeMetadata: true
  });

  return result.matches.map(match => ({
    text: match.metadata.text,
    score: match.score
  }));
}
