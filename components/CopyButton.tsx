"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "Copy instructions" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button type="button" className="btn primary" onClick={copy}>
      {state === "done" ? "Copied" : state === "fail" ? "Copy blocked: use download" : label}
    </button>
  );
}
