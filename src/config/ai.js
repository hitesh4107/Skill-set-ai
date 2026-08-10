const FREE_MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.5-flash",
  "gemini-2.5-flash",
];

const modelOverride = import.meta.env.VITE_GEMINI_MODEL?.trim();

const modelChain = modelOverride
  ? [modelOverride, ...FREE_MODELS.filter((model) => model !== modelOverride)]
  : FREE_MODELS;

const aiConfig = {
  model: modelChain[0],
  fallbackModels: modelChain.slice(1),
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  generationConfig: {
    responseMimeType: "application/json",
    maxOutputTokens: 8192,
  },
};

export const isGeminiConfigured = Boolean(aiConfig.apiKey);

export default aiConfig;
