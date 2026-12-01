"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, MapPin, Menu, Ticket, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/stays", label: "Stays" },
  { href: "/plan", label: "AI Planner" },
  { href: "/contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
        <MapPin className="h-5 w-5" />
      </span>
      <span className={cn("text-lg font-bold tracking-tight", light ? "text-white" : "text-ink")}>
        Sagar<span className="text-brand">–</span>Pahar
      </span>
    </Link>
  );
}

export default function Navbar({ announcement }: { announcement?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <>
      {announcement && (
        <div className="bg-brand-dark px-4 py-2 text-center text-xs font-medium text-white/90">{announcement}</div>
      )}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn("transition hover:text-ink", pathname.startsWith(n.href) && "text-brand")}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {ready && !user && (
              <>
                <Link href="/login" className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:block">
                  Sign in
                </Link>
                <Link href="/register" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
                  Sign up
                </Link>
              </>
            )}
            {ready && user && (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenu((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-3 text-sm font-medium hover:bg-slate-50"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="hidden max-w-28 truncate sm:block">{user.name.split(" ")[0]}</span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>
                {menu && (
                  <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 text-sm shadow-xl">
                    <p className="truncate px-4 py-2 text-xs text-slate-400">{user.email}</p>
                    <Link href="/account" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50">
                      <Ticket className="h-4 w-4 text-slate-400" /> My trips & bookings
                    </Link>
                    {user.role === "ADMIN" && (
                      <Link href="/admin" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50">
                        <LayoutDashboard className="h-4 w-4 text-slate-400" /> Admin panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setMenu(false);
                        router.push("/");
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            )}
            <button onClick={() => setOpenFor(open ? null : pathname)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 lg:hidden" aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                {n.label}
              </Link>
            ))}
            {!user && (
              <Link href="/login" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Sign in
              </Link>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
