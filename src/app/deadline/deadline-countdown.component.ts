import { AsyncPipe, DecimalPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { DeadlineApiService } from './deadline-api.service';
import { DeadlineCountdownViewModel } from './deadline.models';

@Component({
  selector: 'app-deadline-countdown',
  standalone: true,
  imports: [NgIf, AsyncPipe, DecimalPipe],
  templateUrl: './deadline-countdown.component.html',
  styleUrls: ['./deadline-countdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeadlineCountdownComponent {
  private readonly deadlineApi = inject(DeadlineApiService);

  /** Single cold stream: one HTTP request per subscription (use one `async` pipe in template). */
  readonly vm$: Observable<DeadlineCountdownViewModel> = this.deadlineApi.observeSecondsRemaining().pipe(
    map((secondsLeft): DeadlineCountdownViewModel => ({ status: 'live', secondsLeft })),
    startWith<DeadlineCountdownViewModel>({ status: 'loading' }),
    catchError((err: unknown): Observable<DeadlineCountdownViewModel> => {
      let message = 'Unable to load deadline.';
      if (err instanceof HttpErrorResponse) {
        const body = err.error as { message?: string } | null | undefined;
        message = body?.message ?? err.message ?? message;
      } else if (err instanceof Error) {
        message = err.message;
      }
      return of({ status: 'error', message });
    }),
  );
}
