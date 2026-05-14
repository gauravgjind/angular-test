export interface DeadlineApiResponse {
  secondsLeft: number;
}

export type DeadlineCountdownViewModel =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'live'; secondsLeft: number };
