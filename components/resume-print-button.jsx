"use client";

export function ResumePrintButton() {
  return (
    <button type="button" className="link-button" onClick={() => window.print()}>
      Print / Save PDF
    </button>
  );
}
