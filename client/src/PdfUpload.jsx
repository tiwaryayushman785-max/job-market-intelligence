import { useState } from "react";
import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfUpload({ onText }) {
  const [status, setStatus] = useState("");

  const read = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setStatus("Reading...");
    try {
      const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const content = await (await pdf.getPage(i)).getTextContent();
        text += content.items.map((item) => (item.str || "") + (item.hasEOL ? "\n" : "")).join("") + "\n";
      }
      onText(text.trim());
      setStatus(text.trim() ? "Resume loaded" : "No text found. Paste your resume instead.");
    } catch {
      onText("");
      setStatus("Could not read this PDF. Paste your resume instead.");
    }
  };

  return (
    <p>
      <input type="file" accept="application/pdf" onChange={read} /> {status}
    </p>
  );
}
