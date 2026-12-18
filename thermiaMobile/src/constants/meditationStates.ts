export interface MeditationConfig {
  code: string;
  title: string;
  message: string;
}

export const MEDITATION_STATES = {
  STORE_DEAD: {
    code: 'ERR_001',
    title: 'Store Unavailable',
    message: 'We lost connection to our data store. Please restart the app.',
  },
  AUTH_CORRUPT: {
    code: 'ERR_002',
    title: 'Session Dubious',
    message: 'Your security token could not be verified.',
  },
  UNKNOWN: {
    code: 'ERR_999',
    title: 'Something Went Wrong',
    message: 'An unexpected error occurred.',
  },
} as const;

export type MeditationKey = keyof typeof MEDITATION_STATES;
