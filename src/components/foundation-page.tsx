import { site } from "@/lib/site";

export function FoundationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-2xl rounded-2xl border border-emerald-900/15 bg-white p-8 shadow-sm sm:p-12">
        <p className="mb-5 text-sm font-semibold tracking-wide text-emerald-800 uppercase">
          Application foundation · Sprint 01
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {site.name}
        </h1>
        <p className="mt-3 text-xl font-medium">{site.institution}</p>
        <p className="mt-6 text-lg italic">{site.motto}</p>
        <p
          role="note"
          className="mt-8 rounded-lg border border-amber-500/40 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950"
        >
          {site.notice}
        </p>
        <p className="mt-6 text-sm text-slate-600">
          Foundation status: the application is running. Academic data,
          accounts, store, and AI features are planned for later sprints.
        </p>
      </div>
    </main>
  );
}
