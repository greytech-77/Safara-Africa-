"use client";
import { useState } from "react";
export default function Newsletter({ labels = { placeholder: "Your email", signUp: "Sign up", thanks: "Thank you. We will be in touch." } }: { labels?: { placeholder: string; signUp: string; thanks: string } }) {
  const [done, setDone] = useState(false);
  if (done) return <p className="text-sm text-white/80">{labels.thanks}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex max-w-sm border-b border-white/30">
      <input required type="email" placeholder={labels.placeholder} aria-label={labels.placeholder} className="flex-1 bg-transparent py-3 text-white placeholder:text-white/75 focus:outline-none" />
      <button className="text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:text-ochre">{labels.signUp}</button>
    </form>
  );
}
