"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";

export interface AdminOptions {
  destinations: { id: string; name: string }[];
  providers: { id: string; businessName: string }[];
  areas: { id: string; name: string; destinationId: string }[];
  packages: { id: string; title: string }[];
}

const Ctx = createContext<AdminOptions | null>(null);

/** Lookup lists for admin selects, fetched once per admin session. */
export function AdminOptionsProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = useState<AdminOptions | null>(null);
  useEffect(() => {
    api<AdminOptions>("/admin/options").then(setOptions).catch(() => setOptions(null));
  }, []);
  return <Ctx.Provider value={options}>{children}</Ctx.Provider>;
}

export const useAdminOptions = () => useContext(Ctx);
