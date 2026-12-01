"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { api } from "@/lib/api";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const r = await api<{ message: string }>("/subscribe", { method: "POST", json: { email } });
      setMsg(r.message);
      setState("done");
      setEmail("");
    } catch (err) {
      setMsg((err as Error).message);
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="w-full md:w-auto">
      <div className="flex w-full overflow-hidden rounded-xl bg-white p-1 md:w-96">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        <button
          disabled={state === "busy"}
          className="flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
        >
          {state === "done" ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          Subscribe
        </button>
      </div>
      {msg && <p className={`mt-2 text-xs ${state === "error" ? "text-rose-300" : "text-emerald-300"}`}>{msg}</p>}
    </form>
  );
}
