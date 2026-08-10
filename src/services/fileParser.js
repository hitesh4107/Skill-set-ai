let parserModulePromise = null;
let workerUrl = null;
let workerPromise = null;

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
      workerPromise = new Worker(workerUrl);
      module.GlobalWorkerOptions.workerPort = workerPromise;
    }
  });
}

export async function extractTextFromPdf(file) {
  const pdfjsLib = await loadParserModule();

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
    disableAutoFetch: true,
    disableStream: true,
  }).promise;

  let text = "";
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => item.str).join(" ");
    text += `\n--- Page ${pageNumber} ---\n${pageText}`;
  }

  return text.trim();
}
