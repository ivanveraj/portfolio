import { useState } from 'react';

interface Labels {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  unconfigured: string;
}

interface Props {
  labels: Labels;
  /** fallback email shown / used when the form provider isn't configured */
  fallbackEmail: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm({ labels, fallbackEmail }: Props) {
  const formId = import.meta.env.PUBLIC_FORMSPREE_ID as string | undefined;
  const [status, setStatus] = useState<Status>('idle');

  // No provider configured → show a clear note + direct email link instead of a
  // form that would silently fail. (Documented as a TODO in the README.)
  if (!formId) {
    return (
      <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-700 dark:text-amber-300">
        <p>{labels.unconfigured}</p>
        <a href={`mailto:${fallbackEmail}`} className="mt-2 inline-block font-semibold underline">
          {fallbackEmail}
        </a>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('submitting');
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputCls =
    'w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-content placeholder:text-content-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-content">
            {labels.name}
          </label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-content">
            {labels.email}
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-content">
          {labels.message}
        </label>
        <textarea id="cf-message" name="message" required rows={5} className={inputCls} />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-strong disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        {status === 'submitting' ? labels.sending : labels.send}
      </button>

      <p aria-live="polite" className="text-sm">
        {status === 'success' && <span className="text-accent">{labels.success}</span>}
        {status === 'error' && <span className="text-red-500">{labels.error}</span>}
      </p>
    </form>
  );
}
