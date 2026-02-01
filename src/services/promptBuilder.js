export function buildRagPrompt(contextChunks, question) {
  const context = contextChunks
    .map((c, i) => `Context ${i + 1}:\n${c.text}`)
    .join("\n\n");

  return `
You are an assistant that answers questions strictly based on the provided context.
If the answer is not in the context, say "I don't have enough information to answer that."

${context}

Question:
${question}
`;
}



