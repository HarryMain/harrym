import type { ReactNode } from "react";
import { background, profile, projects, scenario, skills } from "./content";

const links = [
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Background", "background"],
  ["Contact", "contact"],
] as const;

const linkClass = "underline decoration-accent decoration-2 underline-offset-4 hover:text-accent";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-14">
      <h2 className="font-display text-3xl font-semibold">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-4xl items-center justify-end gap-4 px-5 py-3 text-sm sm:justify-between">
          <a href="#top" className="hidden font-display text-base font-semibold sm:block">
            {profile.name}
          </a>
          <ul className="flex gap-5 text-muted sm:gap-6">
            {links.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-4xl px-5">
        <section id="top" className="flex flex-col-reverse gap-10 py-16 sm:py-24 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-7xl">{profile.name}</h1>
            <p className="mt-4 font-display text-xl text-muted sm:text-2xl">{profile.tagline}</p>
            <p className="mt-6 max-w-xl text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#projects" className="rounded bg-accent px-5 py-2.5 font-medium text-bg hover:opacity-90">
                See my projects
              </a>
              <a href={`mailto:${profile.email}`} className={`font-medium ${linkClass}`}>
                Email me
              </a>
            </div>
            <figure aria-label="A short test scenario about Harry" className="mt-12 border-l-4 border-accent bg-surface px-5 py-4 font-mono text-[0.8rem] leading-7 sm:text-sm">
              {scenario.map((s, i) => (
                <p key={s.kw + i} className="step" style={{ paddingLeft: `${s.indent * 1.25}rem`, animationDelay: `${0.4 + i * 0.35}s` }}>
                  <span className="font-semibold text-accent">{s.kw}</span> {s.text}
                </p>
              ))}
            </figure>
          </div>
          {profile.photo && (
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-44 w-44 rounded-full object-cover md:h-56 md:w-56" />
          )}
        </section>

        <Section id="projects" title="Projects">
          <ul className="space-y-10">
            {projects.map((p) => (
              <li key={p.title} className="grid gap-2 md:grid-cols-[14rem_1fr] md:gap-8">
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <div>
                  <p>{p.blurb}</p>
                  <p className="mt-2 text-sm text-muted">{p.stack}</p>
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className={`mt-2 inline-block text-sm font-medium ${linkClass}`}>
                      View the code
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-4">
            {skills.map((s) => (
              <div key={s.label} className="grid gap-1 md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="font-semibold">{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="background" title="Background">
          <dl className="space-y-4">
            {background.map((b) => (
              <div key={b.when} className="grid gap-1 md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="text-muted">{b.when}</dt>
                <dd>{b.what}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl text-lg">I’m looking for a junior developer or tester role. Email is the quickest way to reach me.</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-medium">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                LinkedIn
              </a>
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                  GitHub
                </a>
              </li>
            )}
          </ul>
          <p className="mt-6 text-muted">Based in {profile.location}.</p>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        <div className="mx-auto max-w-4xl px-5">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
