import { cosineSimilarity } from "../utils/similarity.js";

const store = [];

export function addEmbedding({ text, embedding }) {
  store.push({ text, embedding });
}

export function similaritySearch(queryEmbedding, topK = 3) {
  return store
    .map(item => ({
      text: item.text,
      score: cosineSimilarity(queryEmbedding, item.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
