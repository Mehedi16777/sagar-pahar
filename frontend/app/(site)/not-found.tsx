import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-6xl font-black text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page drifted out to sea</h1>
      <p className="mt-2 text-slate-600">The page you are looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white">Back to home</Link>
    </div>
  );
}
