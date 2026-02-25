# MVP E2E Checklist

## User flow
- [ ] Open landing page.
- [ ] CTA routes guest to `/sign-up`.
- [ ] Register user.
- [ ] Login user.
- [ ] Complete onboarding.
- [ ] Verify redirect to `/dashboard`.
- [ ] Complete one task with confirmation checkbox enabled.
- [ ] Verify skill and outcome updates on dashboard.
- [ ] Submit one project.
- [ ] Verify project status becomes `reviewed`.
- [ ] Open analytics page and verify chart data renders.

## API sanity
- [ ] Protected endpoint returns 401 without session.
- [ ] Invalid payload returns 400 with `VALIDATION_ERROR`.
- [ ] AI endpoint returns deterministic 501 fallback when disabled.

## Engineering gates
- [ ] `npm run lint` passes.
- [ ] `npm run typecheck` passes.
- [ ] `npm run test` passes.
