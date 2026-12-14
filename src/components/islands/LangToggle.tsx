interface Props {
  /** language this button switches TO */
  to: 'en' | 'es';
  /** destination path in the target language */
  href: string;
  label: string;
}

/**
 * Language switcher. Renders as a real anchor so it works without JS and is
 * crawlable; the island exists per the spec's "interactive language toggle".
 */
export default function LangToggle({ to, href, label }: Props) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-surface px-3 text-sm font-semibold text-content-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {to.toUpperCase()}
    </a>
  );
}
