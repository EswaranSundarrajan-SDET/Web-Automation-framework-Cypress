# Cypress framework
## Execution flow
Feature → step definition → page or business client → reusable helper → Cypress → report.
## Setup
Node 22, npm install, npm run typecheck, npm run test:all.
UI_BASE_URL and API_BASE_URL override demo endpoints.
CI runs UI and API suites concurrently. Cucumber HTML/JSON and JUnit output are configured.
## Design
The generic API transport has no booking-specific logic. Mutating requests are not automatically retried by the transport. Scenario retries can still repeat mutations; design isolated test data before adding write scenarios.
Cypress manages browser lifecycle and retries queries. Fallback selectors must be explicitly approved and unique. Native multiple windows and closed shadow roots are not supported by these helpers.
## Current coverage
Login positive/negative, dropdown, confirmation, booking list, create/replace/patch and unauthorized update. OAuth client credentials cache refreshes before expiry. Docker and cross-browser workflows are configured. CI results, dependency lockfile and report inspection remain acceptance gates. Public demo writes create isolated records but do not delete them.
