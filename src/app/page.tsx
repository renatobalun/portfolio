import Image from "next/image";

const projects = [
  {
    title: "AI Drink Order Agent",
    description:
      "AI agent koji prima tekstualne ili slikovne narudžbe pića, prepoznaje artikle, količine i ambalažu, matcha ih s bazom proizvoda i generira PDF nalog.",
    tech: ["Python", "FastAPI", "LangGraph", "OCR", "PostgreSQL", "ReportLab"],
    highlights: [
      "Obrada nestrukturiranog inputa",
      "Prepoznavanje artikala i količina",
      "Generiranje PDF naloga",
      "Backend API za slanje narudžbi",
    ],
    github: "https://github.com/renatobalun/drink-order-agent",
    demo: "#",
  },
  {
    title: "Auto Service Reservation System",
    description:
      "Full-stack web aplikacija i studentski projekt za rezervaciju termina u autoservisu s javnom rezervacijom, loginom, korisničkim pregledom rezervacija i administratorskim upravljanjem.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
    highlights: [
      "Role: admin, zaposlenik i klijent",
      "Javna i privatna rezervacija termina",
      "Master-detail prikaz rezervacija",
      "CRUD za vozila, klijente i termine",
    ],
    github: "https://github.com/renatobalun/srsa-infsus-projekt",
    demo: "#",
  },
  {
    title: "SQL Multi-Agent Assistant",
    description:
      "Multi-agent sustav koji odlučuje treba li korisnički upit poslati SQL agentu ili drugom specijaliziranom agentu te vraća odgovor iz baze podataka.",
    tech: ["Python", "FastAPI", "LlamaIndex", "PostgreSQL", "AI Agents"],
    highlights: [
      "Natural language to SQL",
      "Routing između agenata",
      "Structured output",
      "Rad s relacijskom bazom",
    ],
    github: "https://github.com/renatobalun/sql-holiday-ai-multiagent",
    demo:"#",
  },
  
];

const skills = {
  Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  Backend: ["FastAPI", "Node.js", "REST APIs", "Prisma", "SQLAlchemy"],
  Databases: ["PostgreSQL", "MongoDB", "Qdrant"],
  AI: ["LangChain", "LangGraph", "LlamaIndex", "OCR", "RAG"],
  Tools: ["Git", "Docker", "Linux/Windows", "VS Code"],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
              Portfolio
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
              Renato Balun
            </h1>

            <h2 className="mt-5 text-2xl font-semibold text-zinc-300 md:text-3xl">
              Junior Full-Stack & AI Developer
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              Gradim web aplikacije, backend sustave i AI agente koristeći
              Next.js, TypeScript, Python, FastAPI, PostgreSQL i moderne AI
              alate. Fokusiram se na konkretne aplikacije koje rješavaju stvarne
              probleme.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
              >
                Projekti
              </a>

              <a
                href="https://github.com/renatobalun"
                target="_blank"
                className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition hover:border-zinc-400 hover:bg-zinc-900"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/renato-balun-63b106327/"
                target="_blank"
                className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition hover:border-zinc-400 hover:bg-zinc-900"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 shadow-2xl md:h-80 md:w-80">
              <Image
                src="/profile.jpg"
                alt="Renato Balun"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Istaknuto iskustvo
          </p>

          <h2 className="text-4xl font-bold text-white">Projekti</h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            Radio sam na puno projekata, ovdje su neki odabrani projekti koji pokazuju moje iskustvo s web aplikacijama i AI agentima. Za uvid u više projekata posjetite moj GitHub profil.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-zinc-900"
            >
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>

              <p className="mt-4 leading-7 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-zinc-400">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="text-blue-400">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-4">
                <a
                  href={project.github}
                  className="text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  GitHub →
                </a>

                {/* <a
                  href={project.demo}
                  className="text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Demo →
                </a> */}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Tech Stack
          </p>

          <h2 className="text-4xl font-bold text-white">Vještine</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
            >
              <h3 className="text-xl font-bold text-white">{category}</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 md:p-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            O meni
          </p>

          <h2 className="text-4xl font-bold text-white">O meni</h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Student sam diplomskog studija programskog inženjerstva i informacijskih sustava na
            FER-u i junior developer. Najviše me zanimaju
            full-stack web aplikacije, backend sustavi, AI
            agenti. Kroz projekte sam radio s Next.js, TypeScriptom, Python
            backendom, PostgreSQL bazama, Prisma ORM-om, FastAPI-jem i alatima
            poput LangChain, LangGraph i LlamaIndex.
          </p>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-400">
            Volim raditi projekte koji imaju jasnu poslovnu logiku: rezervacije,
            narudžbe, automatizaciju, obradu podataka i pametne asistente. Osim
            web razvoja, zanimaju me i algoritmi, optimizacija i sustavi koji
            rješavaju kompleksnije probleme.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Kontakt
          </p>

          <h2 className="text-4xl font-bold text-white">
            Izgradimo nešto zajedno.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Otvoren sam za junior developer pozicije, studentske poslove,
            freelance projekte i suradnje na web ili AI aplikacijama.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:renato.balun.ets@gmail.com"
              className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
            >
              Pošaljite email
            </a>

            <a
              href="https://github.com/renatobalun"
              target="_blank"
              className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition hover:border-zinc-400 hover:bg-zinc-900"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/renato-balun-63b106327/"
              target="_blank"
              className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition hover:border-zinc-400 hover:bg-zinc-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Renato Balun.
      </footer>
    </main>
  );
}
