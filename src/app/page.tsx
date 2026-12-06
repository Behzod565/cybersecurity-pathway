import Link from "next/link";
const stages = [
  {
    number: "01",
    title: "Computing Foundations",
    description: "Understand computers, operating systems, Linux, Windows, Python and Git.",
    level: "Beginner",
  },
  {
    number: "02",
    title: "Computer Networking",
    description: "Learn TCP/IP, DNS, HTTP, IP addressing, routing and network architecture.",
    level: "Beginner",
  },
  {
    number: "03",
    title: "Programming & Computer Science",
    description: "Develop programming skills, algorithms, databases and software engineering.",
    level: "Beginner – Intermediate",
  },
  {
    number: "04",
    title: "Cybersecurity Fundamentals",
    description: "Explore security principles, cryptography, authentication and risk management.",
    level: "Intermediate",
  },
  {
    number: "05",
    title: "Core Security Domains",
    description: "Explore web security, network defense, digital forensics and malware analysis.",
    level: "Intermediate",
  },
  {
    number: "06",
    title: "Advanced Security Engineering",
    description: "Study secure architecture, threat modeling, detection and formal methods.",
    level: "Advanced",
  },
  {
    number: "07",
    title: "Specialization Tracks",
    description: "Choose a direction: Red Team, Blue Team, research, cryptography or cloud security.",
    level: "Advanced",
  },
  {
    number: "08",
    title: "Professional Development",
    description: "Build a portfolio, read research, contribute to open source and collaborate.",
    level: "Advanced",
  },
  {
    number: "09",
    title: "Capstone Projects",
    description: "Apply your knowledge to substantial, documented security engineering projects.",
    level: "Expert",
  },
];

const resources = [
  {
    name: "OWASP",
    category: "WEB APPLICATION SECURITY",
    description: "Guides, standards and practical knowledge for building more secure applications.",
    url: "https://owasp.org/",
  },
  {
    name: "PortSwigger Web Security Academy",
    category: "PRACTICAL WEB SECURITY",
    description: "Free learning materials and interactive labs for web application security.",
    url: "https://portswigger.net/web-security",
  },
  {
    name: "Cisco Networking Academy",
    category: "NETWORKING",
    description: "Free networking and cybersecurity learning resources for students.",
    url: "https://www.netacad.com/",
  },
];

const specializations = [
  ["01", "Offensive Security", "Understand vulnerabilities through authorized security testing.", "offensive-security"],
  ["02", "Defensive Security", "Learn monitoring, detection, incident response and defense.", "defensive-security"],
  ["03", "Security Research", "Investigate security problems and develop original solutions.", "security-research"],
  ["04", "Cryptography", "Explore encryption, mathematical foundations and secure protocols.", "cryptography"],
  ["05", "Application Security", "Design, assess and improve the security of software.", "application-security"],
  ["06", "AI & Cybersecurity", "Study machine learning applications and security challenges.", "ai-cybersecurity"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.10),transparent_55%)]" />

      <nav className="relative z-10 border-b border-white/[0.07] bg-[#080b12]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-lg font-bold text-emerald-400">
              C
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Cybersecurity<span className="text-emerald-400">Pathway</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="/roadmap" className="transition hover:text-white">Roadmap</a>
            <a href="#specializations" className="transition hover:text-white">Specializations</a>
            <a href="#resources" className="transition hover:text-white">Resources</a>
            <a href="#about" className="transition hover:text-white">About</a>
          </div>

          <a
            href="#roadmap"
            className="rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-[#07110e] transition hover:bg-emerald-300"
          >
            Explore roadmap <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-[1.15fr_0.85fr] md:py-32">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-xs font-medium tracking-wide text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            A FREE, STRUCTURED CYBERSECURITY LEARNING PLATFORM
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Build your path into
            <span className="block text-emerald-400">cybersecurity.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            From your first command-line experience to advanced security research.
            Follow a structured roadmap, practice your skills and build meaningful projects.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#roadmap"
              className="rounded-lg bg-emerald-400 px-6 py-3.5 font-semibold text-[#07110e] transition hover:bg-emerald-300"
            >
              Start learning <span aria-hidden="true">→</span>
            </a>
            <a
              href="#specializations"
              className="rounded-lg border border-white/15 px-6 py-3.5 font-semibold text-slate-200 transition hover:border-emerald-400/50 hover:bg-white/[0.04]"
            >
              Explore specializations
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/[0.08] pt-7">
            <div>
              <p className="text-2xl font-bold text-white">09</p>
              <p className="mt-1 text-xs text-slate-500">Learning stages</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">06</p>
              <p className="mt-1 text-xs text-slate-500">Specialization tracks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="mt-1 text-xs text-slate-500">Free to use</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-emerald-400/[0.06] blur-3xl" />
          <div className="relative rounded-2xl border border-white/10 bg-[#101722] p-6 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
              <div>
                <p className="text-sm font-semibold text-white">Your learning journey</p>
                <p className="mt-1 text-xs text-slate-500">A structured path from foundations to mastery</p>
              </div>
              <span className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300">
                ROADMAP
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {stages.slice(0, 5).map((stage, index) => (
                <div key={stage.number} className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${index === 0 ? "bg-emerald-400 text-[#07110e]" : "bg-slate-800 text-slate-300"}`}>
                    {stage.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-100">{stage.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{stage.level}</p>
                  </div>
                  <span className="text-slate-600">→</span>
                </div>
              ))}
              <div className="py-1 text-center text-xs tracking-widest text-slate-600">•••</div>
              <div className="rounded-xl border border-dashed border-emerald-400/20 bg-emerald-400/[0.04] p-4 text-center">
                <p className="text-sm font-medium text-emerald-300">Your journey continues</p>
                <p className="mt-1 text-xs text-slate-500">Explore all nine learning stages</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="relative z-10 border-y border-white/[0.07] bg-[#0c111a] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">THE LEARNING ROADMAP</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Nine stages. One structured journey.</h2>
            <p className="mt-4 leading-7 text-slate-400">
              Build your knowledge progressively. Each stage develops the foundations
              needed to understand more advanced cybersecurity concepts.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stages.map((stage) => (
              <a
                key={stage.number}
                href={`/roadmap?stage=${stage.number}`}
                aria-label={`Explore Stage ${stage.number}: ${stage.title}`}
                className="group block rounded-xl border border-white/[0.08] bg-[#101722] p-6 transition duration-200 hover:-translate-y-1 hover:border-emerald-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-emerald-400">{stage.number}</span>
                  <span className="rounded-md bg-white/[0.05] px-2.5 py-1 text-[10px] text-slate-400">{stage.level}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{stage.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{stage.description}</p>
                <div className="mt-6 border-t border-white/[0.07] pt-4 text-sm font-medium text-emerald-400">
                  Learning stage <span className="ml-1 transition group-hover:ml-2">→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="specializations" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">FIND YOUR DIRECTION</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Explore specializations.</h2>
          <p className="mt-4 leading-7 text-slate-400">
            Cybersecurity is a broad field. Discover different disciplines and
            find the areas you want to explore more deeply.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {specializations.map(([number, title, description, slug]) => (
            <Link
              key={number}
              href={`/specializations/${slug}`}
              className="group rounded-xl border border-white/[0.08] bg-[#101722] p-6 transition duration-200 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-[#131e2a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
            >
              <span className="text-sm font-bold text-emerald-400">{number} / TRACK</span>
              <h3 className="mt-5 text-lg font-semibold transition group-hover:text-emerald-300">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
              <p className="mt-6 text-sm font-semibold text-emerald-400">
                Explore track <span aria-hidden="true">→</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="resources" className="relative z-10 border-y border-white/[0.07] bg-[#0c111a] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">LEARN WITHOUT PAYING</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Free learning resources.</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-400">
                Discover useful educational platforms, documentation and practical learning materials.
              </p>
            </div>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-xs text-emerald-300">
              Free resources
            </span>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {resources.map((resource) => (
              <a
                key={resource.name}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-white/[0.08] bg-[#101722] p-6 transition hover:border-emerald-400/40"
              >
                <p className="text-[10px] font-bold tracking-widest text-emerald-400">{resource.category}</p>
                <h3 className="mt-5 text-lg font-semibold group-hover:text-emerald-300">{resource.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{resource.description}</p>
                <p className="mt-6 text-sm font-medium text-emerald-400">Visit resource ↗</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.09] to-[#101722] p-8 text-center sm:p-14">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">START WITH THE FUNDAMENTALS</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Your cybersecurity journey starts here.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Learn with structure, practice in authorized environments and
            turn knowledge into projects that demonstrate your skills.
          </p>
          <a href="#roadmap" className="mt-8 inline-flex rounded-lg bg-emerald-400 px-6 py-3.5 font-semibold text-[#07110e] transition hover:bg-emerald-300">
            Explore the roadmap →
          </a>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-slate-300">
            Cybersecurity<span className="text-emerald-400">Pathway</span>
          </p>
          <p className="text-xs text-slate-500">A free educational project. Learn responsibly. Practice ethically.</p>
          <p className="text-xs text-slate-600">© 2026 Cybersecurity Pathway</p>
        </div>
      </footer>
    </main>
  );
}
