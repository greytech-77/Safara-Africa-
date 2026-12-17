"use client";
import { useState } from "react";
import { sendLead } from "@/components/journal/LeadForm";
import { track } from "@/lib/track";

export default function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      await sendLead({ source: "newsletter", pageSlug: window.location.pathname, email: f.get("email"), company: f.get("company") });
      track("generate_lead", { source: "newsletter" });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  };

  if (state === "done") return <p role="status" className="ftr__news-done">Thank you. You are on the list.</p>;
  return (
    <>
      <form onSubmit={submit} className="ftr__news" aria-labelledby="ftr-news">
        <label htmlFor="ftr-email" className="sr-only">Your email</label>
        <input id="ftr-email" required name="email" type="email" autoComplete="email" placeholder="Your email" className="ftr__news-input" />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <button type="submit" disabled={state === "sending"} className="ftr__news-btn">{state === "sending" ? "Sending…" : "Sign up"}</button>
      </form>
      {error && <p role="alert" className="ftr__news-error">{error}</p>}
    </>
  );
}
