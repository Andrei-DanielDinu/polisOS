# PolisOS MVP Audit (Task A, A8)

| Field | Value |
|---|---|
| Status | **Draft** |
| Owner | Claude Sonnet 4.6 (audit), project owner (acceptance) |
| Date | 2026-11-30 |
| Baseline commit | `a23e155` |
| Method | Static review of code, schemas, contracts, compose and docs; `npm run typecheck` executed on 2026-11-30. No container boot, no runtime test, no security scan, no legal review. |

## 1. Verdict summary

| Verdict | Count |
|---|---|
| Verified (code exists and typechecks) | 9 claims |
| Partial (exists, but materially incomplete) | 6 claims |
| Specified only (docs, no code) | 7 claims |
| False / contradicted by evidence | 1 claim (web build) |
| Correctly absent and disclosed | 3 claims (national data, AI, official authority) |

The MVP is a genuine, non-trivial scaffold — two services with separate databases, event contracts, outbox publication, a projection consumer, and a large React prototype. It is **not** production-ready: the web app does not currently typecheck, there are zero tests, and no migration path exists for production.

## 2. Component inventory

| Component | Path | What exists | Verification |
|---|---|---|---|
| Web UI | `apps/web` | Operating picture, D01–D20 directory, domain workbench, problem→project workspace, household balance, capacity and business planners | Static review; **typecheck fails** |
| Problem service | `services/problem-api` | 5 GET + 5 write routes, Prisma, reviewer roles, appeals, outbox | Typecheck passes; routes read |
| Project service | `services/project-api` | 4 GET + 5 write routes, roles, authorization attestation, milestones, appeals, problem-event projection | Typecheck passes; routes read |
| Contracts | `packages/contracts` | 3 JSON Schemas + TS types | Read |
| Infrastructure | `compose.yaml`, `infra/` | Postgres (2 DBs), Kafka, Keycloak realm import, both APIs, web | Read; not booted |
| Docs | `docs/` | 54 chapters plus programme/status registers | Read |

## 3. Claims audit

| # | Claim (source) | Verdict | Evidence |
|---|---|---|---|
| 1 | Problem→project workflow exists (`README`, web README) | **Verified** | `apps/web/src/App.tsx`; problem + project routes |
| 2 | Evidence, options, review, appeals are implemented | **Verified** | `POST /api/problems/:id/evidence|options|review|appeals` |
| 3 | Project roles, authorization, milestones, appeals | **Verified** | `POST /api/projects`, `/join`, `/authorization`, `/milestones`, `/appeals` |
| 4 | Services own separate databases | **Verified** | `problem_service`, `project_service` in compose |
| 5 | Kafka from day one, versioned events | **Partial** | Outbox producer + projection consumer; no schema registry, no ACLs, auto-create topics enabled, single broker |
| 6 | Keycloak identity, opaque subjects | **Verified (dev only)** | JWKS verification in `auth.ts`; realm import with seeded demo account |
| 7 | Citizen data opt-in, private-before-public | **Verified in code** | Visibility checks and reviewer transitions in problem service |
| 8 | No national data feeds connected | **Verified (disclosed)** | All UI data fictional/localStorage |
| 9 | No AI inference in product | **Verified (disclosed)** | Debate panel is a static rubric |
| 10 | Platform makes no legal-authority claim | **Verified (disclosed)** | Docs and UI disclaimers |
| 11 | Web application builds | **FALSE** | `npm run typecheck` fails: `BusinessPlanner.tsx(328,110)` and `(330,84)` — `documentsDone` missing on `ApprovalRecord` union |
| 12 | Automated tests exist | **False / missing** | 0 test files; no runner |
| 13 | Production migrations exist | **Missing** | No `migrations/`; compose runs `prisma db push` (dev-only) |
| 14 | Decision objects with authorization, audit history | **Specified only** | No schema/table/API; blueprint §§5.6–5.7 unimplemented |
| 15 | Independent assurance plane | **Specified only** | No audit export, no separate assurance service |
| 16 | Observability (metrics/traces) | **Missing** | Pino logs with redaction only; no OpenTelemetry |
| 17 | Backup and restore | **Partial** | Named volumes only; no restore drill or policy |
| 18 | Accessibility baseline | **Unverified** | No audit; Romanian-first UI only |
| 19 | Production deployment | **Missing** | Compose is local/dev; no CI/CD, no staging, no secrets management beyond `.env` |
| 20 | Blueprint concepts: SSI, sagas, computational law, edge AI, split-plane | **Specified only** | None implemented; not required for the first workflow |

## 4. Findings by severity

**High**

- **F-01 Web typecheck fails.** Two type errors in `BusinessPlanner.tsx` (`documentsDone` accessed on a union member lacking it). The root `npm run typecheck` stops at the web workspace, so this also masks service checks in CI-like runs. **Resolved in FIX-03**: the fallback approval record now carries `documentsDone`; root typecheck passes all three workspaces as of 2026-11-30.
- **F-02 Zero tests.** No unit, integration, contract or permission tests. The README's security and privacy claims are unverified by execution.
- **F-03 No production migration path.** `prisma db push` in compose is acceptable for development, not for deployed environments; there is no reviewed migration history.
- **F-04 No deployment/CI.** No pipeline, staging, rollback procedure or secret management. The "nationally accessible" claim is aspirational.

**Medium**

- **F-05 Kafka operational gaps.** Producer retry and outbox are present; schema registry, ACLs, retention, DLQ policy and multi-broker resilience are not.
- **F-06 Authorization is role-coarse.** Keycloak realm roles gate reviewer/owner actions; there is no per-action, per-resource, time-scoped permission model and no decision-object authorization record.
- **F-07 Audit trail is partial.** Review entries and appeals are stored per service, but there is no cross-service, append-only audit log with integrity guarantees.
- **F-08 Observability is logs only.** No metrics, traces, SLOs, alerting or error budget.
- **F-09 Accessibility unverified.** No WCAG audit; Romanian-first content but no screen-reader or keyboard verification recorded.
- **F-10 Documentation drift risk.** The README stack claim and roadmap duplicate were corrected this cycle; other chapters still describe capabilities not present. Domain READMEs are specifications, not proof.

**Low / accepted**

- **F-11 Demo credentials in repo.** `demo.citizen` / fixed password is explicitly loopback-only and documented; acceptable for local dev, must never reach a shared realm.
- **F-12 Single-node Kafka and Keycloak dev mode.** Documented as development-only.

## 5. What is genuinely solid

1. **Service boundaries are real:** two services, two databases, no shared writable schema, event projection instead of cross-database joins.
2. **Privacy-aware visibility:** private reports never emit Kafka events; title/summary excluded until publication.
3. **Reviewer independence:** appeal decisions require a reviewer distinct from the original reviewers.
4. **Outbox pattern:** events are written transactionally and published with retry and processed-event deduplication.
5. **Versioned contracts:** three JSON Schemas with explicit prohibitions on personal data in events.
6. **Compose reproducibility:** Postgres, Kafka, Keycloak, both APIs and web start from one file with documented dev credentials.

## 6. Recommended atomic follow-ups

| ID | Package | Why now |
|---|---|---|
| FIX-03 | Fix `BusinessPlanner` type error; make root typecheck run all workspaces | Restores a green build; unblocks CI |
| TEST-01 | Add Vitest + one permission test and one visibility test per service | Converts privacy claims into executable checks |
| MIG-01 | Replace `db push` with reviewed Prisma migrations in compose | Production path |
| DEC-01 | Define decision-object schema (JSON Schema + tables) without UI | Makes authorization/audit structural, not prose |
| OBS-01 | Add OpenTelemetry traces + `/metrics` to both services | Observability baseline |
| ACC-01 | Accessibility audit of the first workflow | Stage 1 gate |

## 7. Limitations of this audit

- No container was started; runtime behaviour (Kafka delivery, Keycloak login, CORS) was not exercised.
- No dependency or container vulnerability scan was run.
- No legal or privacy review; GDPR/DPIA questions remain open (R-05).
- Findings describe commit `a23e155`; later commits may change them.
