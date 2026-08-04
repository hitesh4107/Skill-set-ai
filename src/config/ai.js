const aiConfig = {
  model: "gemini-2.5-flash-lite",
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  generationConfig: {
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
  },
};

export default aiConfig;
