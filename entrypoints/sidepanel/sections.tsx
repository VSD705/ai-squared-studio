import { useState } from 'react';
import { Card, Icon, SampleTag, SectionHeading, StateCard, type IconName } from './components';
import { previewStates, samplePrompt, sampleUsage, type PreviewState } from './demo';

const formatNumber = new Intl.NumberFormat('en-US');

const previewDetails = {
  loading: {
    icon: 'overview',
    title: 'Loading preview',
    description: 'The token breakdown appears here after chat capture finishes.',
  },
  empty: {
    icon: 'empty',
    title: 'No captured messages',
    description: 'Token usage appears after messages are captured from a supported chat.',
  },
  unsupported: {
    icon: 'unsupported',
    title: 'Unsupported platform preview',
    description: 'ChatGPT is the first planned integration. Website detection is unavailable in this build.',
  },
  error: {
    icon: 'error',
    title: 'Couldn’t load usage',
    description: 'This is an example error. Choose Sample data to return to the dashboard.',
  },
} satisfies Record<Exclude<PreviewState, 'sample'>, {
  icon: IconName;
  title: string;
  description: string;
}>;

function TokenUsage() {
  return (
    <section className="token-surface relative isolate overflow-hidden rounded-[1.25rem] p-4 text-white shadow-sm min-[420px]:p-5" aria-labelledby="token-usage-title">
      <div aria-hidden="true" className="token-rings pointer-events-none absolute inset-0 -z-10" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="token-usage-title" className="text-xs font-semibold tracking-[0.12em] text-token-caption uppercase">
          Token usage
        </h2>
        <SampleTag onDark />
      </div>
      <p className="mt-4 text-[2.8rem] leading-none font-bold tracking-tight tabular-nums">
        {formatNumber.format(sampleUsage.total)}
      </p>
      <p className="mt-1.5 text-sm text-token-caption">
        Captured-text tokens in {sampleUsage.messages} example messages
      </p>
      <div className="mt-5 flex h-2 gap-1" aria-hidden="true">
        <span className="rounded-full bg-apricot" style={{ flexGrow: sampleUsage.user }} />
        <span className="rounded-full bg-lilac" style={{ flexGrow: sampleUsage.assistant }} />
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="flex items-center gap-1.5 text-xs text-token-caption">
            <span className="size-2 rounded-full bg-apricot" aria-hidden="true" />
            User
          </dt>
          <dd className="mt-0.5 font-semibold tabular-nums">{formatNumber.format(sampleUsage.user)}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-xs text-token-caption">
            <span className="size-2 rounded-full bg-lilac" aria-hidden="true" />
            Assistant
          </dt>
          <dd className="mt-0.5 font-semibold tabular-nums">{formatNumber.format(sampleUsage.assistant)}</dd>
        </div>
      </dl>
    </section>
  );
}

function TokenComparison() {
  const { originalTokens, revisedTokens } = samplePrompt;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="sr-only">{originalTokens} original tokens, {revisedTokens} revised tokens.</p>
      <p className="flex items-center gap-2 font-semibold tabular-nums" aria-hidden="true">
        <span className="text-2xl">{originalTokens}</span>
        <Icon name="arrow" className="size-4 text-muted" />
        <span className="text-2xl">{revisedTokens}</span>
        <span className="text-sm font-normal text-muted">tokens</span>
      </p>
      <span className="rounded-full bg-lavender px-2 py-1 text-xs font-semibold text-violet-ink">
        {originalTokens - revisedTokens} fewer
      </span>
    </div>
  );
}

function PromptEfficiency() {
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-peach text-ink">
          <Icon name="coach" />
        </span>
        <h2 className="mr-auto font-semibold">Prompt efficiency</h2>
        <SampleTag />
      </div>
      <div className="mt-3.5">
        <TokenComparison />
        <p className="mt-1 text-sm text-muted">Original and revised example prompt</p>
      </div>
      <div className="mt-3 border-t border-line pt-2">
        <a href="#prompt-coach" className="inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm font-semibold text-violet-ink hover:underline">
          See the prompt example <Icon name="arrow" className="size-4" />
        </a>
      </div>
    </Card>
  );
}

export function Overview() {
  const [preview, setPreview] = useState<PreviewState>('sample');

  return (
    <>
      <SectionHeading
        title="Overview"
        control={(
          <label className="grid w-full grid-cols-1 items-center gap-1 text-xs font-semibold text-muted min-[260px]:grid-cols-[1fr_auto] min-[420px]:w-auto min-[420px]:grid-cols-1">
            Preview state
            <select
              className="min-h-9 max-w-full rounded-lg border border-line bg-surface px-2 text-xs font-semibold text-ink"
              value={preview}
              onChange={(event) => setPreview(event.currentTarget.value as PreviewState)}
            >
              {Object.entries(previewStates).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        )}
      />
      <p className="sr-only" role="status">
        {preview === 'sample' ? 'Showing sample data.' : preview !== 'error' && previewDetails[preview].title}
      </p>
      {preview === 'sample' ? (
        <div className="grid gap-3.5">
          <TokenUsage />
          <PromptEfficiency />
          <p className="flex items-start gap-1.5 px-1 text-xs leading-relaxed text-muted">
            <Icon name="lock" className="mt-px size-3.5 shrink-0" />
            No chat is connected. These examples use fictional values.
          </p>
        </div>
      ) : (
        <StateCard {...previewDetails[preview]} alert={preview === 'error'}>
          {preview === 'loading' && (
            <div className="grid w-full max-w-48 gap-2 pt-1 motion-safe:animate-pulse" aria-hidden="true">
              <div className="h-2.5 rounded-full bg-lavender" />
              <div className="mx-auto h-2.5 w-3/5 rounded-full bg-lavender" />
            </div>
          )}
        </StateCard>
      )}
    </>
  );
}

export function PromptCoach() {
  return (
    <>
      <SectionHeading title="Prompt Coach" description="See an example of a clearer, more specific prompt." />
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">Prompt comparison</h2>
          <SampleTag />
        </div>
        <div className="mt-3">
          <TokenComparison />
        </div>
        <div className="mt-4 grid gap-2.5 min-[520px]:grid-cols-2">
          <div className="rounded-xl bg-canvas p-3">
            <h3 className="text-xs font-bold text-muted">Original</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{samplePrompt.original}</p>
          </div>
          <div className="rounded-xl bg-lavender p-3">
            <h3 className="text-xs font-bold text-violet-ink">Revised</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{samplePrompt.revised}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          This example asks for three causes and a quick check for each. Counts are illustrative. Draft analysis is unavailable in this build.
        </p>
      </Card>
    </>
  );
}

const exportFormats = [
  { name: 'Markdown', description: 'A readable transcript' },
  { name: 'JSON', description: 'A structured transcript' },
];

export function ContextBridge() {
  return (
    <>
      <SectionHeading title="Context Bridge" description="Prepare to carry a conversation into a new chat." />
      <div className="grid gap-3.5">
        <Card>
          <div className="flex items-center gap-2">
            <Icon name="file" className="size-5 shrink-0 text-violet-ink" />
            <h2 className="font-semibold">Transcript formats</h2>
          </div>
          <ul className="mt-3 divide-y divide-line border-t border-line">
            {exportFormats.map(({ name, description }) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-2 py-2.5 last:pb-0">
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="mt-0.5 text-xs text-muted">{description}</p>
                </div>
                <span className="rounded-full bg-canvas px-2 py-1 text-xs font-semibold text-muted">Planned</span>
              </li>
            ))}
          </ul>
        </Card>
        <StateCard
          icon="bridge"
          title="Guided handoff is planned"
          description="Transcript export and handoff prompts will become available after chat capture is implemented."
        />
      </div>
    </>
  );
}

export function History() {
  return (
    <>
      <SectionHeading title="History" description="Review local usage across conversations." />
      <StateCard
        icon="history"
        title="No conversation history"
        description="Aggregate usage will appear here when local history becomes available."
      />
    </>
  );
}

const previewSettings = [
  { label: 'Website and chat access', value: 'Off' },
  { label: 'Chat and draft storage', value: 'Off' },
  { label: 'Remote processing', value: 'Off' },
];

export function Settings() {
  return (
    <>
      <SectionHeading title="Settings" description="Review the privacy settings for this build." />
      <Card>
        <div className="flex items-center gap-2">
          <Icon name="lock" className="size-5 shrink-0 text-violet-ink" />
          <h2 className="font-semibold">Privacy</h2>
        </div>
        <dl className="mt-3 divide-y divide-line border-y border-line">
          {previewSettings.map(({ label, value }) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
              <dt>{label}</dt>
              <dd className="rounded-full bg-canvas px-2 py-1 text-xs font-semibold text-muted">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          This build only displays local previews. Editable preferences are planned.
        </p>
      </Card>
    </>
  );
}
