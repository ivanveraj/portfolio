import { useMemo, useState } from 'react';

export interface ProjectCard {
  slug: string;
  title: string;
  summary: string;
  role: string | null;
  dates: string;
  stack: string[];
  href: string;
  image: string;
  imageAlt: string;
}

interface Props {
  projects: ProjectCard[];
  allLabel: string;
  viewLabel: string;
  todoLabel: string;
}

export default function ProjectFilters({ projects, allLabel, viewLabel, todoLabel }: Props) {
  const [active, setActive] = useState<string>('__all__');

  const tags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.stack.forEach((s) => set.add(s)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const visible = active === '__all__' ? projects : projects.filter((p) => p.stack.includes(active));

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
        <FilterButton active={active === '__all__'} onClick={() => setActive('__all__')}>
          {allLabel}
        </FilterButton>
        {tags.map((tag) => (
          <FilterButton key={tag} active={active === tag} onClick={() => setActive(tag)}>
            {tag}
          </FilterButton>
        ))}
      </div>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <li key={p.slug}>
            <a
              href={p.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <div className="aspect-[16/9] overflow-hidden border-b border-border bg-surface-2">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-content-muted">
                  {p.role ? <span>{p.role}</span> : <Todo label={todoLabel} />}
                  {p.dates ? <span aria-hidden="true">·</span> : null}
                  {p.dates ? <span>{p.dates}</span> : <Todo label={todoLabel} />}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-content group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-content-muted">{p.summary}</p>
                {p.stack.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 5).map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs text-content-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4">
                    <Todo label={todoLabel} />
                  </div>
                )}
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  {viewLabel}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
        (active
          ? 'border-accent bg-accent text-accent-contrast'
          : 'border-border bg-surface text-content-muted hover:text-accent')
      }
    >
      {children}
    </button>
  );
}

function Todo({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
      {label}
    </span>
  );
}
