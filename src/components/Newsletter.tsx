"use client";
import { useState } from "react";
export default function Newsletter() {
  const [done, setDone] = useState(false);
  if (done) return <p className="text-sm text-white/80">Thank you. We will be in touch.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex max-w-sm border-b border-white/30">
      <input required type="email" placeholder="Your email" aria-label="Your email" className="flex-1 bg-transparent py-3 text-white placeholder:text-white/75 focus:outline-none" />
      <button className="text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:text-ochre">Sign up</button>
    </form>
  );
}
