# Release acceptance gates
A release requires successful type checking, UI/API regression, all browser jobs, Docker execution, strict dependency audit and report validation on the same commit. Never treat configuration as execution evidence.
Use npm ci after committing the generated package-lock.json. Keep credentials in CI secrets; demo credentials are public and must not be reused in production.
Fallback selectors are approved alternatives, not AI-generated changes. Ambiguous matches fail. GET may retry once on 401; writes are not automatically replayed by the authentication wrapper. Scenario retries can repeat writes; isolate test data.
Use dedicated non-production environments for mutation tests. Public demo bookings are not deleted. Closed shadow roots and native multi-window workflows are outside Cypress support.
Remaining gates: committed lockfile, deterministic token and retry tests, visual report inspection, environment-specific acceptance and branch protection.
