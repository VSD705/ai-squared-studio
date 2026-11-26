// Fixed presentation fixtures for P1. The panel has no live data source.
export const sampleUsage = {
  total: 3248,
  messages: 12,
  user: 1104,
  assistant: 2144,
};

export const samplePrompt = {
  original: 'I’m trying to understand why my plant has yellow leaves. Could you tell me what might be happening and maybe provide some ideas about what to check first?',
  revised: 'List three common causes of yellow leaves on a houseplant and one quick check for each.',
  originalTokens: 42,
  revisedTokens: 27,
};

export const previewStates = {
  sample: 'Sample data',
  loading: 'Loading',
  empty: 'Empty',
  unsupported: 'Unsupported platform',
  error: 'Error',
} as const;

export type PreviewState = keyof typeof previewStates;
