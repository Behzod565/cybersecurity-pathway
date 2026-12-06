import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpecialization, specializations } from "@/data/specializations";

export function generateStaticParams() {
  return specializations.map((item) => ({ slug: item.slug }));
}

export default async function SpecializationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getSpecialization(slug);

  if (!item) notFound();

  return (
    <main className="min-h-screen bg-[#080b12] text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.10),transparent_55%)]" />
      <nav className="relative border-b border-white/[0.07] bg-[#080b12]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-bold tracking-tight hover:text-emerald-300">
            Cybersecurity Pathway
          </Link>
          <Link href="/roadmap" className="text-sm text-emerald-400 hover:text-emerald-300">
            Learning roadmap →
          </Link>
        </div>
      </nav>

      <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <Link href="/#specializations" className="text-sm text-slate-400 transition hover:text-emerald-300">
          ← All specializations
        </Link>

        <header className="mt-10 max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">
            {item.number} / SPECIALIZATION
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            {item.overview}
          </p>
          <Link
            href="/roadmap"
            className="mt-8 inline-flex rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-[#07110e] transition hover:bg-emerald-300"
          >
            Explore the learning roadmap →
          </Link>
        </header>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#101722] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">What you will explore</h2>
            <ul className="mt-6 space-y-4">
              {item.focus.map((entry) => (
                <li key={entry} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="text-emerald-400">✓</span>
                  {entry}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#101722] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Important foundations</h2>
            <ul className="mt-6 space-y-4">
              {item.concepts.map((entry) => (
                <li key={entry} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="text-emerald-400">◆</span>
                  {entry}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">BUILD YOUR PORTFOLIO</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Practical project ideas</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {item.projects.map((project, index) => (
              <article key={project.title} className="rounded-xl border border-white/[0.08] bg-[#101722] p-6">
                <p className="text-xs font-bold text-emerald-400">PROJECT 0{index + 1}</p>
                <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-7 sm:p-9">
          <h2 className="text-xl font-bold">Ready to start learning?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Use the structured Cybersecurity Pathway curriculum to develop your foundations and track your learning progress.
          </p>
          <Link href="/roadmap" className="mt-6 inline-flex font-semibold text-emerald-400 hover:text-emerald-300">
            Open the learning roadmap →
          </Link>
        </section>

        <footer className="mt-16 border-t border-white/[0.08] pt-7 text-sm text-slate-500">
          <Link href="/" className="hover:text-emerald-300">Cybersecurity Pathway</Link>
          <span className="mx-2">/</span>
          <span>{item.title}</span>
        </footer>
      </div>
    </main>
  );
}
