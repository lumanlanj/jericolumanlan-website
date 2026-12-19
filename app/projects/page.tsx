import { readProjects } from "@/lib/projects";
import Container from "@/components/Container";

export const revalidate = 0;

export const metadata = {
  title: "Projects — Jerico Lumanlan",
  description:
    "Agents and tools Jerico Lumanlan builds and uses day to day, including Carl, Competitive Analysis Agent, ClaudeBar, and SiteBar.",
  alternates: { canonical: "/projects" },
};

const FEATURED = new Set(["carl", "mahta"]);
const MENU_BAR = new Set(["claudebar", "sitebar"]);

export default async function ProjectsPage() {
  const projects = await readProjects();
  const featured = projects.filter((p) => FEATURED.has(p.slug));
  const menuBar = projects.filter((p) => MENU_BAR.has(p.slug));
  const rest = projects.filter((p) => !FEATURED.has(p.slug) && !MENU_BAR.has(p.slug));

  return (
    <Container>
    <section>
      <header className="mb-6">
        <h1 className="text-[26px] font-bold uppercase tracking-[2.5px] mb-1 text-(--color-ink)">
          Projects
        </h1>
        <div className="text-[12.5px] font-mono text-(--color-muted) tracking-[0.3px]">
          Selected work
        </div>
      </header>
      <hr className="border-(--color-border) mb-9" />

      {featured.length > 0 && (
        <ProjectGroup label="Featured" projects={featured} />
      )}
      {menuBar.length > 0 && (
        <ProjectGroup label="Menu-bar tools" projects={menuBar} />
      )}
      {rest.length > 0 && (
        <ProjectGroup label="More" projects={rest} />
      )}
      {projects.length === 0 && (
        <p className="text-(--color-muted)">No projects yet.</p>
      )}
    </section>
    </Container>
  );
}

type Listed = Awaited<ReturnType<typeof readProjects>>[number];

function ProjectGroup({
  label,
  projects,
}: {
  label: string;
  projects: Listed[];
}) {
  return (
    <div className="mb-12 last:mb-0">
      <p className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-(--color-muted)">
        {label}
      </p>
      <div className="flex flex-col gap-8">
        {projects.map((p) => (
          <article key={p.slug} className="min-w-0">
            <h2 className="text-[16px] font-semibold text-(--color-ink) mb-1.5 flex flex-wrap items-center gap-2">
              {p.links?.[0] ? (
                <a
                  href={p.links[0].url}
                  target={p.links[0].url.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener"
                  className="no-underline hover:opacity-60 transition flex items-center gap-2"
                >
                  <span className="text-[13px]">↗</span>
                  {p.title}
                </a>
              ) : (
                <span className="flex items-center gap-2">{p.title}</span>
              )}
              {p.status !== "live" && (
                <span className="text-[10px] uppercase tracking-wider text-(--color-muted) font-normal">
                  {p.status}
                </span>
              )}
            </h2>
            <p className="text-[15px] text-(--color-bio) leading-relaxed">{p.description}</p>
            {p.highlights && p.highlights.length > 0 && (
              <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                {p.highlights.map((h) => (
                  <li
                    key={h}
                    className="relative pl-[18px] text-[13.5px] leading-relaxed text-(--color-bio)"
                  >
                    <span
                      className="absolute left-0 top-[0.55em] h-[5px] w-[5px] bg-(--color-hair)"
                      aria-hidden="true"
                    />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
