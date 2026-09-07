import { getParsedText, saveParsedText } from "./pdfStorage";

let parserModulePromise = null;
let workerUrl = null;
let workerPromise = null;

const memoryCache = new Map();

function cacheKey(file) {
  return `${file.name}_${file.size}_${file.lastModified}`;
}

function yieldToMain() {
  return new Promise((resolve) => {
    if (typeof MessageChannel !== "undefined") {
      const ch = new MessageChannel();
      ch.port1.onmessage = resolve;
      ch.port2.postMessage(null);
    } else {
      setTimeout(resolve, 0);
    }
  });
}

async function loadParserModule() {
  if (!parserModulePromise) {
    parserModulePromise = import("pdfjs-dist").then((module) => {
      workerUrl = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
      module.GlobalWorkerOptions.workerSrc = workerUrl;
      return module;
    });
  }
  return parserModulePromise;
}

export function preloadPdfParser() {
  return loadParserModule().then((module) => {
    if (workerUrl && !workerPromise) {
      workerPromise = new Worker(workerUrl, { type: "module" });
      module.GlobalWorkerOptions.workerPort = workerPromise;
    }
  });
}

export async function extractTextFromPdf(file, parsedId, onProgress) {
  const key = cacheKey(file);

  const memHit = memoryCache.get(key);
  if (memHit) {
    onProgress?.(100);
    return memHit;
  }

  if (parsedId) {
    const dbHit = await getParsedText(parsedId);
    if (dbHit) {
      memoryCache.set(key, dbHit);
      onProgress?.(100);
      return dbHit;
    }
  }

  onProgress?.(10);
  const pdfjsLib = await loadParserModule();

  if (workerUrl && !workerPromise) {
    workerPromise = new Worker(workerUrl, { type: "module" });
    pdfjsLib.GlobalWorkerOptions.workerPort = workerPromise;
  }

  onProgress?.(20);
  const arrayBuffer = await file.arrayBuffer();
  onProgress?.(35);

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
    disableAutoFetch: true,
    disableStream: true,
    disableFontFace: true,
    isEvalSupported: false,
    enableXfa: false,
    useSystemFonts: false,
  }).promise;

  const totalPages = pdf.numPages;
  onProgress?.(45);

  let text = "";
  for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent({ includeMarkedContent: false });
    const pageText = content.items.map((item) => item.str).join(" ");
    text += `\n--- Page ${pageNumber} ---\n${pageText}`;

    onProgress?.(45 + Math.round((pageNumber / totalPages) * 50));

    if (pageNumber < totalPages) {
      await yieldToMain();
    }
  }

  const result = text.trim();

  memoryCache.set(key, result);

  if (parsedId) {
    saveParsedText(parsedId, result).catch(() => {});
  }

  onProgress?.(100);
  return result;
}

export function clearParseCache() {
  memoryCache.clear();
}