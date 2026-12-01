import Link from "next/link";
import { cn } from "@/lib/utils";

/** Server-rendered pagination that keeps the current filters. */
export default function Pager({
  page,
  pages,
  basePath,
  params,
}: {
  page: number;
  pages: number;
  basePath: string;
  params: Record<string, string | undefined>;
}) {
  if (pages <= 1) return null;
  const href = (p: number) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
    q.set("page", String(p));
    return `${basePath}?${q}`;
  };
  return (
    <nav className="mt-10 flex justify-center gap-1.5">
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          className={cn(
            "grid h-9 w-9 place-items-center rounded-lg text-sm font-semibold",
            p === page ? "bg-brand text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50",
          )}
        >
          {p}
        </Link>
      ))}
    </nav>
  );
}
