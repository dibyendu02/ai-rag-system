export function decidePipeline(retrievedChunks) {
  if (!retrievedChunks || retrievedChunks.length === 0) {
    return "DIRECT";
  }

  const bestScore = retrievedChunks[0].score;

  if (bestScore < 0.4) {
    return "DIRECT";
  }

  return "RAG";
}
