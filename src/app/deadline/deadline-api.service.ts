import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  asyncScheduler,
  distinctUntilChanged,
  map,
  Observable,
  of,
  switchMap,
  timer,
} from 'rxjs';
import { environment } from '../../environments/environment';
import { DEADLINE_API_URL } from './deadline-api.tokens';
import { DeadlineApiResponse } from './deadline.models';

/**
 * Fetches the server snapshot once, then derives the displayed countdown from
 * `performance.now()` so display stays aligned with real elapsed time (avoids
 * `setInterval` drift and accounts for HTTP latency).
 */
@Injectable({ providedIn: 'root' })
export class DeadlineApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(DEADLINE_API_URL);

  /**
   * Emits the number of whole seconds remaining, at most once per second and
   * only when the value changes (`distinctUntilChanged` → fewer change detections).
   */
  observeSecondsRemaining(): Observable<number> {
    return this.loadSnapshot$().pipe(
      map((body) => ({
        secondsLeft: Math.max(0, Math.floor(body.secondsLeft)),
        anchorMs: performance.now(),
      })),
      switchMap(({ secondsLeft, anchorMs }) =>
        timer(0, 1000, asyncScheduler).pipe(
          map(() =>
            Math.max(0, secondsLeft - Math.floor((performance.now() - anchorMs) / 1000)),
          ),
          distinctUntilChanged(),
        ),
      ),
    );
  }

  /** Static value from `environment` when no backend exists; otherwise GET from API. */
  private loadSnapshot$(): Observable<DeadlineApiResponse> {
    if (environment.useDeadlineApiMock) {
      return of({ secondsLeft: environment.mockSecondsLeft });
    }
    return this.http.get<DeadlineApiResponse>(this.apiUrl);
  }
}
