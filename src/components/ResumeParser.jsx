import { useEffect, useRef, useState } from "react";
import { useGemini } from "../hooks/useGemini";
import { isGeminiConfigured } from "../config/ai";
import { extractTextFromPdf, preloadPdfParser } from "../services/fileParser";

const MAX_PDF_SIZE = 10 * 1024 * 1024;

export default function ResumeParser({ resumeText, onResumeTextChange }) {
  const { loading, error, data, execute } = useGemini();
  const fileInputRef = useRef(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState(null);
  const [pdfLoaded, setPdfLoaded] = useState(false);

  useEffect(() => {
    preloadPdfParser().catch(() => {});
  }, []);

  const handleParse = () => {
    execute("parseResume", resumeText);
  };

  const handleFileSelected = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    setPdfError(null);
    setPdfLoaded(false);

    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPdfError("Only PDF files are supported.");
      return;
    }
    if (file.size > MAX_PDF_SIZE) {
      setPdfError("File exceeds the 10 MB size limit.");
      return;
    }

    setPdfLoading(true);
    try {
      const text = await extractTextFromPdf(file);
      if (!text.trim()) {
        setPdfError("No text could be extracted from this PDF. It may be a scanned image.");
        return;
      }
      onResumeTextChange(text);
      setPdfLoaded(true);
    } catch {
      setPdfError("Could not read the PDF. Please try a different file.");
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Parse Your Resume</h2>
      <p className="text-sm text-secondary mb-4">
        Paste your resume content or upload a PDF. AI extracts name, contact, skills, experience, education, and projects.
      </p>
      <textarea
        rows={10}
        className="w-full rounded-xl border border-border bg-card p-4 text-sm text-white placeholder:text-secondary resize-y focus:outline-none focus:border-primary/50 transition-colors"
        placeholder="Paste your resume content here..."
        value={resumeText}
        onChange={(e) => onResumeTextChange(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          onClick={handleParse}
          disabled={loading || !resumeText || !isGeminiConfigured}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Parsing..." : "Parse Resume"}
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={pdfLoading}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-white hover:border-white/20 disabled:opacity-50 transition-colors"
        >
          {pdfLoading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-primary" />
              Reading PDF...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
              Upload PDF
            </>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={handleFileSelected}
        />
        <span className="text-xs text-secondary">{resumeText.length} characters</span>
      </div>

      {pdfLoaded && (
        <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-400">
          PDF imported. Review the extracted text below and then run the analysis.
        </div>
      )}

      {pdfError && (
        <div className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {pdfError}
        </div>
      )}

      {!isGeminiConfigured && (
        <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-400">
          The Gemini API key is not configured, so resume parsing is disabled. Add{" "}
          <code className="text-amber-300">VITE_GEMINI_API_KEY</code> to your{" "}
          <code className="text-amber-300">.env</code> file to enable it.
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {data && (
        <div className="mt-8 rounded-xl border border-border bg-card p-6 space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Candidate Profile</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Name", value: data.name },
                { label: "Email", value: data.email },
                { label: "Phone", value: data.phone },
                { label: "Location", value: data.location },
                { label: "LinkedIn", value: data.linkedin },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border p-3">
                  <div className="text-xs font-medium text-secondary uppercase mb-1">{item.label}</div>
                  <div className="text-sm text-white break-all">{item.value || "—"}</div>
                </div>
              ))}
            </div>
          </div>

          {data.summary && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Summary</h3>
              <p className="text-sm text-secondary leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.skills?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {data.experience?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Experience</h3>
              <div className="space-y-3">
                {data.experience.map((exp, i) => (
                  <div key={i} className="rounded-lg border border-border p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                      <span className="text-sm font-semibold text-white">{exp.role}</span>
                      <span className="text-xs text-secondary">{exp.duration}</span>
                    </div>
                    <div className="text-xs text-primary mb-2">{exp.company}</div>
                    <ul className="space-y-1">
                      {exp.highlights?.map((h, j) => (
                        <li key={j} className="text-xs text-secondary flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">&#8594;</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Education</h3>
              <div className="space-y-3">
                {data.education.map((edu, i) => (
                  <div key={i} className="rounded-lg border border-border p-4">
                    <div className="text-sm font-semibold text-white">{edu.degree}</div>
                    <div className="text-xs text-primary">{edu.institution}</div>
                    <div className="text-xs text-secondary mt-1">{edu.year}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.projects?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Projects</h3>
              <div className="space-y-3">
                {data.projects.map((proj, i) => (
                  <div key={i} className="rounded-lg border border-border p-4">
                    <div className="text-sm font-semibold text-white mb-1">{proj.name}</div>
                    <p className="text-xs text-secondary mb-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies?.map((tech, j) => (
                        <span key={j} className="rounded bg-bg-main px-2 py-0.5 text-xs text-secondary">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.certifications?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Certifications</h3>
              <ul className="space-y-1">
                {data.certifications.map((cert, i) => (
                  <li key={i} className="text-sm text-secondary">&#8226; {cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
