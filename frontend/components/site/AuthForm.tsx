"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, MapPin } from "lucide-react";
import { useAuth } from "@/lib/auth";

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const router = useRouter();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : undefined;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user =
        mode === "login"
          ? await login(form.email, form.password)
          : await register({ name: form.name, email: form.email, password: form.password, phone: form.phone || undefined });
      router.push(safeNext ?? (user.role === "ADMIN" ? "/admin" : "/account"));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const field = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="grid min-h-[calc(100vh-200px)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/destinations/sajek.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c2a66]/90 to-[#0c2a66]/30" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <MapPin className="h-8 w-8" />
          <h2 className="mt-4 text-3xl font-bold">From the sea to the hills.</h2>
          <p className="mt-2 text-white/80">Plan, book and track your Bangladesh trips in one place.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-14">
        <form onSubmit={submit} className="w-full max-w-sm">
          <h1 className="text-2xl font-extrabold tracking-tight">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {mode === "login" ? "Sign in to book and manage your trips." : "It takes less than a minute."}
          </p>
          <div className="mt-6 space-y-4">
            {mode === "register" && (
              <label className="block">
                <span className="text-xs font-semibold text-slate-500">Full name</span>
                <input required minLength={2} value={form.name} onChange={set("name")} className={field} />
              </label>
            )}
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Email</span>
              <input type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={field} />
            </label>
            {mode === "register" && (
              <label className="block">
                <span className="text-xs font-semibold text-slate-500">Mobile (optional)</span>
                <input pattern="(\+?88)?01[3-9]\d{8}" placeholder="01XXXXXXXXX" value={form.phone} onChange={set("phone")} className={field} />
              </label>
            )}
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Password</span>
              <input
                type="password"
                required
                minLength={mode === "register" ? 8 : 1}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={form.password}
                onChange={set("password")}
                className={field}
              />
            </label>
          </div>
          {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} {mode === "login" ? "Sign in" : "Create account"}
          </button>
          <p className="mt-5 text-center text-sm text-slate-500">
            {mode === "login" ? (
              <>New here? <Link href={`/register${safeNext ? `?next=${encodeURIComponent(safeNext)}` : ""}`} className="font-semibold text-brand">Create an account</Link></>
            ) : (
              <>Already have an account? <Link href={`/login${safeNext ? `?next=${encodeURIComponent(safeNext)}` : ""}`} className="font-semibold text-brand">Sign in</Link></>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
