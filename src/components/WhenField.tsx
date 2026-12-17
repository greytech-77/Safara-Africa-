"use client";
import { useEffect, useState } from "react";

// "When would you like to travel?": a month first (most people do not have a date yet), with an exact date as an option.
// The list starts from the current month, so it is built in the browser, not at build time.
export default function WhenField({ id, name, input, label, compact = false }: { id: string; name: string; input: string; label: string; compact?: boolean }) {
  const [months, setMonths] = useState<string[]>([]);
  const [exact, setExact] = useState(false);
  useEffect(() => {
    const now = new Date();
    setMonths(Array.from({ length: 18 }, (_, i) => new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })));
  }, []);
  return (
    <div>
      <label htmlFor={id} className={label}>{exact ? "Start date" : compact ? "Travel month" : "When would you like to travel?"}</label>
      {exact ? (
        <input id={id} name="startDate" type="date" min={new Date().toISOString().slice(0, 10)} className={input} />
      ) : (
        <select id={id} name={name} defaultValue="" className={input}>
          <option value="">Choose a month</option>
          <option>I am flexible</option>
          {months.map((m) => <option key={m}>{m}</option>)}
          <option>Later than this</option>
        </select>
      )}
      <button type="button" onClick={() => setExact((x) => !x)} className={`${compact ? "absolute right-3.5 top-0 text-[13px]" : "mt-1 text-[14px]"} min-h-[32px] text-gold-dark underline decoration-gold-light underline-offset-4 hover:decoration-ink`}>
        {exact ? "Choose a month instead" : "I have an exact date"}
      </button>
    </div>
  );
}
