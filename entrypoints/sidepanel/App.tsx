import { useEffect, useRef, useSyncExternalStore } from 'react';
import type { JSX } from 'react';
import { Icon, type IconName } from './components';
import { ContextBridge, History, Overview, PromptCoach, Settings } from './sections';

const sections = [
  { id: 'overview', name: 'Overview', icon: 'overview', View: Overview },
  { id: 'prompt-coach', name: 'Prompt Coach', icon: 'coach', View: PromptCoach },
  { id: 'context-bridge', name: 'Context Bridge', icon: 'bridge', View: ContextBridge },
  { id: 'history', name: 'History', icon: 'history', View: History },
  { id: 'settings', name: 'Settings', icon: 'settings', View: Settings },
] as const satisfies ReadonlyArray<{
  id: string;
  name: string;
  icon: IconName;
  View: () => JSX.Element;
}>;

function getSection() {
  return sections.find(({ id }) => window.location.hash === `#${id}`) ?? sections[0];
}

function subscribeToSectionChange(update: () => void) {
  window.addEventListener('hashchange', update);
  return () => window.removeEventListener('hashchange', update);
}

export function App() {
  const activeSection = useSyncExternalStore(subscribeToSectionChange, getSection);
  const previousSection = useRef(activeSection);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousSection.current === activeSection) return;
    previousSection.current = activeSection;
    window.scrollTo(0, 0);
    main.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [activeSection]);

  const { View } = activeSection;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-2xl px-3.5 min-[420px]:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-plum text-apricot">
                <Icon name="brand" className="size-6" />
              </span>
              <span className="text-[0.95rem] font-bold tracking-tight">AI² Companion</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-2.5 py-1 text-xs font-semibold text-violet-ink">
              <span className="size-1.5 rounded-full bg-violet-ink" aria-hidden="true" />
              UI preview
            </span>
          </div>
          <nav aria-label="Companion sections" className="grid grid-cols-3 gap-1 py-2 min-[300px]:grid-cols-5">
            {sections.map(({ id, name, icon }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={id === activeSection.id ? 'page' : undefined}
                className="flex min-h-15 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1.5 text-center text-[0.6875rem] leading-tight font-semibold wrap-anywhere text-muted hover:bg-canvas hover:text-ink aria-[current=page]:bg-lavender aria-[current=page]:text-violet-ink min-[420px]:text-xs"
              >
                <Icon name={icon} className="size-[1.125rem] shrink-0" />
                {name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main ref={main} aria-labelledby="section-heading" className="mx-auto max-w-2xl px-3.5 pt-5 pb-8 min-[420px]:px-6 min-[420px]:pt-6">
        <View />
      </main>
    </>
  );
}
