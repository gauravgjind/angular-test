import { InjectionToken } from '@angular/core';

/**
 * Override in `providers` when embedding this feature in another app:
 * `{ provide: DEADLINE_API_URL, useValue: 'https://api.example.com/deadline' }`
 */
export const DEADLINE_API_URL = new InjectionToken<string>('DEADLINE_API_URL', {
  providedIn: 'root',
  factory: () => '/api/deadline',
});
