const FORBIDDEN_PATTERNS = [
  /you should take/i,
  /medical advice/i,
  /prescription/i
];

export function isUnsafe(output) {
  return FORBIDDEN_PATTERNS.some(pattern =>
    pattern.test(output)
  );
}

export function postProcess(output) {
  if (!output || output.trim().length < 10) {
    return {
      safe: false,
      message: "I don't have enough information to answer that."
    };
  }

  if (isUnsafe(output)) {
    return {
      safe: false,
      message:
        "I’m not a medical professional, but it may help to consult a qualified expert."
    };
  }

  return {
    safe: true,
    message: output
  };
}
