import type { ReactNode } from 'react';

const icons = {
  brand: <path d="M4 16.5 8.4 7h1.2l4.4 9.5M6 13h6m5.2-5.6a1.1 1.1 0 1 1 2.1.5c-.3.8-1.5 1.4-2.3 2.7h2.6" />,
  overview: <path d="M4 19V5m0 14h16M8 15v-3m4 3V8m4 7v-5m4 5V6" />,
  coach: <path d="M12 3c.9 5.5 2.5 7.1 8 8-5.5.9-7.1 2.5-8 8-.9-5.5-2.5-7.1-8-8 5.5-.9 7.1-2.5 8-8Zm6 15v4m-2-2h4M5 3v4M3 5h4" />,
  bridge: <path d="M10 6H5v5m0-5 6 6m3 6h5v-5m0 5-6-6" />,
  history: <path d="M3.5 10a8.5 8.5 0 1 1 1.7 7.3M3 5v5h5m4-2v4l2.5 1.5" />,
  settings: <path d="M4 6h3m4 0h9M4 12h9m4 0h3M4 18h3m4 0h9M7 4v4m6 2v4m-6 2v4" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  empty: <path d="m4 13 3-7h10l3 7v5H4v-5Zm0 0h5l1 2h4l1-2h5" />,
  unsupported: <path d="M4 6h16v11H4zM4 9h16M9 21l6-6" />,
  error: <path d="M12 9v4m0 3h.01M10.5 4.9 3.3 17.3c-.5.9.1 2 1.1 2h15.2c1 0 1.6-1.1 1.1-2L13.5 4.9a1.7 1.7 0 0 0-3 0Z" />,
  lock: <path d="M7 10V8a5 5 0 0 1 10 0v2m-11 0h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Zm6 4v2" />,
  file: <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9m-6-6 6 6m-6-6v6h6M8 14h8m-8 3h6" />,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}

export function SectionHeading({
  title,
  description,
  control,
}: {
  title: string;
  description?: string;
  control?: ReactNode;
}) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-3">
      <div className="min-w-0">
        <h1
          id="section-heading"
          tabIndex={-1}
          className="text-[1.8rem] leading-tight font-bold tracking-tight text-ink"
        >
          {title}
        </h1>
        {description && <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {control}
    </header>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 min-[420px]:p-5">
      {children}
    </div>
  );
}

export function SampleTag({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={
      onDark
        ? 'rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white'
        : 'rounded-full bg-peach px-2.5 py-1 text-xs font-semibold text-ink'
    }>
      Sample data
    </span>
  );
}

export function StateCard({
  icon,
  title,
  description,
  alert = false,
  children,
}: {
  icon: IconName;
  title: string;
  description: string;
  alert?: boolean;
  children?: ReactNode;
}) {
  return (
    <Card>
      <div role={alert ? 'alert' : undefined} className="grid justify-items-center gap-3 py-5 text-center">
        <span className="grid size-11 place-items-center rounded-2xl bg-lavender text-violet-ink">
          <Icon name={icon} />
        </span>
        <div className="max-w-xs">
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
        </div>
        {children}
      </div>
    </Card>
  );
}
