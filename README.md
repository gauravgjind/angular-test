# AngularTest

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.

## Deadline countdown (local mock vs production API)

The app includes a **deadline countdown** that reads `{ secondsLeft: number }` from `GET /api/deadline` (or a static value locally). The logic lives in `src/app/deadline/` (`DeadlineApiService`, `DeadlineCountdownComponent`).

### How local and production differ

Angular swaps the **environment file** at build time using **`fileReplacements`** in `angular.json` (under the **development** build configuration).

| Situation | Which file is compiled | `useDeadlineApiMock` | What happens |
|-----------|------------------------|----------------------|----------------|
| **`ng serve`** (default) | `environment.development.ts` | `true` | No HTTP call. The service uses **`mockSecondsLeft`** from that file (currently **120** seconds). |
| **`ng build`** (default **production**) | `environment.ts` | `false` | The service calls **`HttpClient.get`** on the deadline URL (default **`/api/deadline`**). |

So: **local dev server = static mock**, **production build = real API**.

### Changing the mock duration

Edit **`src/environments/environment.development.ts`** and set **`mockSecondsLeft`** to the number of seconds you want for local testing.

### Pointing the app at a different API URL

By default the service requests **`/api/deadline`**. In a larger app you can override the URL with the **`DEADLINE_API_URL`** injection token (see `src/app/deadline/deadline-api.tokens.ts`).

### Running against a real backend while developing

1. Set **`useDeadlineApiMock`** to **`false`** in **`src/environments/environment.development.ts`** (or use `ng serve --configuration production`, which uses the production environment and therefore the API path without the mock).

2. Ensure your API is reachable. **`proxy.conf.json`** forwards **`/api`** to **`http://localhost:3000`** during `ng serve`; adjust the target port or host to match your server.

### Unit tests

`ng test` uses the **production** environment file (`environment.ts`) unless you configure replacements in the test target. With **`useDeadlineApiMock: false`**, tests can mock HTTP with **`HttpClientTestingModule`** as in `app.component.spec.ts`.

---

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
