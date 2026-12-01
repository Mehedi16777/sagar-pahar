"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { api } from "@/lib/api";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setMsg("");
    try {
      const r = await api<{ message: string }>("/contact", {
        method: "POST",
        json: { ...form, phone: form.phone || undefined, subject: form.subject || undefined },
      });
      setMsg(r.message);
      setState("done");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setMsg((err as Error).message);
      setState("idle");
    }
  }

  const field = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">Send us a message</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label><span className="text-xs font-semibold text-slate-500">Name</span><input required minLength={2} value={form.name} onChange={set("name")} className={field} /></label>
        <label><span className="text-xs font-semibold text-slate-500">Email</span><input type="email" required value={form.email} onChange={set("email")} className={field} /></label>
        <label><span className="text-xs font-semibold text-slate-500">Phone (optional)</span><input value={form.phone} onChange={set("phone")} className={field} /></label>
        <label><span className="text-xs font-semibold text-slate-500">Subject</span><input value={form.subject} onChange={set("subject")} className={field} /></label>
        <label className="sm:col-span-2"><span className="text-xs font-semibold text-slate-500">Message</span><textarea required minLength={10} rows={5} value={form.message} onChange={set("message")} className={field} /></label>
      </div>
      {msg && (
        <p className={`mt-4 flex items-center gap-2 rounded-lg p-3 text-sm ${state === "done" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
          {state === "done" && <CheckCircle2 className="h-4 w-4" />} {msg}
        </p>
      )}
      <button disabled={state === "busy"} className="mt-5 flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
        {state === "busy" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
      </button>
    </form>
  );
}
