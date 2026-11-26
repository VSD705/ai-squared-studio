# AI² Companion — Product Brief

## One-line promise
Help people **get useful results from AI with less wasted context, fewer unnecessary interactions, and better cost visibility**.

## User problem
AI users lack clear visibility into conversation size, write prompts that can be unnecessarily vague/repetitive, and lose working context when moving to another chat or model. API users also care about model-dependent token costs. Free-tier access limits are **not necessarily token quotas**.

## Target user and platform
- Primary initial audience: frequent browser-based AI-chat users, including students, developers, and researchers.
- Phase 1 platform: Chrome extension, with **ChatGPT** as the first integrated website.
- Unsupported sites may use a manual paste-and-analyze fallback.
- No backend, account, or remote LLM API needed for the Phase 1 features.

## Phase 1 user-facing capabilities
1. **Token Tracker** — Count captured user and assistant text with a named tokenizer; show captured message count, coverage, and current chat statistics.
2. **Prompt Coach** — Nonintrusive, opt-in-local rule-based findings for ambiguity, contradictions, unnecessary repetition, and task-specific clarity; never auto-rewrite or submit.
3. **Token Difference** — When a suggested revision is genuinely available, compare its tokenizer-based count with the original, and describe tradeoffs. No unverified 'money saved' claims.
4. **Context Bridge** — User-initiated Markdown/JSON transcript export and guided handoff prompt; warn if capture is incomplete. No automatic semantic summary without an inference model.
5. **Usage Insights** — Local per-chat aggregate stats, history, settings, and data deletion controls; do not duplicate repeated snapshots.
6. **Browser Side Panel** — Readable, accessible panel showing current platform, metrics, prompt suggestions, and handoff controls.

## Distinctions to make in the UI and docs
- **Captured-text token count**: exact for the selected tokenizer on the text actually extracted.
- **Model context consumption**: may differ because of hidden instructions, tools, summaries, multimodal content, or platform implementations; usually an estimate.
- **API billing**: price depends on the provider/model, input/output modality, and caching; not inferred from a visible chat alone.
- **Free-plan remaining allowance**: generally unavailable from token counting; never pretend to display an authoritative countdown.
- **Potential efficiency** is not the same as measured improvement in answer quality or real bill reduction.

## Phase 1 non-goals
- Paid LLM-backed auto-optimization or autocomplete on every keystroke.
- Tracking exact remaining free-plan limits or exact actual billed costs on consumer chat sites.
- Multi-platform integrations beyond the first stable ChatGPT adapter.
- Automatic message sending or cross-site browser control.
- Cloud sync, user accounts, server, agent autonomy, or desktop IDE support.

## Success criteria / portfolio demo
- Install the unpacked extension, open a supported ChatGPT chat, and see captured-text counts update without duplicates.
- Type a test prompt and see a high-confidence linter suggestion without interference with typing/submission.
- View original/revised token counts for a supported suggestion.
- Export a captured conversation and prepare a portable handoff with partial-capture warnings when needed.
- Restart Chrome and see retained aggregate history; clear data on demand.
- Automated tests verify tokenization, reconciliation, rules, storage, and export; known limitations are published.

## Future phases (not authorized work)
- Additional chatbot adapters (Claude, Gemini, others).
- Benchmarked model-specific suggestions and LLM-assisted rewrites with explicit consent.
- API usage/cost integrations with authoritative provider telemetry.
- Model comparison, A/B prompt tests, and developer SDK.

## Scope change policy
Any proposed feature beyond Phase 1 must be discussed and approved, then logged in `docs/DECISIONS.md` and reflected in `docs/PLAN.md`.
