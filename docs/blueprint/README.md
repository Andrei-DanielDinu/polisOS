# PolisOS Blueprint (Versioned Copy)

| Field | Value |
|---|---|
| Status | **Canonical snapshot** |
| Canonical version | `BLUEPRINT-v0.7.md` (CLAUDE-1.md v0.7, 74 sections) |
| Historical version | `archive/BLUEPRINT-v0.1.md` (CLAUDE.md v0.1) |
| Imported | 2026-11-30 |
| Authority | ADR-015 |

## Why this exists

ADR-015 designates v0.7 as the blueprint governing new Task A/B work and v0.1 as historical reference. Both previously lived outside the repository, so contributors and agents could not open the document they were required to follow. This folder makes the governing text version-controlled alongside the code.

## Provenance

| Version | Source path (pre-import) | SHA-256 | Lines |
|---|---|---|---|
| v0.7 | `C:\Users\User\Desktop\PolisOS\CLAUDE-1.md` | `8640be9b1e59e91e816212f6b605c5d3b011441b0a07b5680a900fe7099f7ac2` | 3,056 |
| v0.1 | `C:\Users\User\Desktop\PolisOS\CLAUDE.md` | `02c67acf41f72c9a04a5b3dd268b46abf155b4629f472e34ece434601f27a302` | 2,187 |

The copied files hash-match the originals at import time. The repository copies are now the reference; the external originals are no longer authoritative.

## Rules

1. **v0.7 governs new work.** Where v0.1 and v0.7 conflict, v0.7 wins. Section 74 governs the existing MVP via audit-and-extract.
2. **Edits require a decision.** Any change to `BLUEPRINT-v0.7.md` needs an ADR or a decision-register entry naming the section and the reason.
3. **Unresolved by default.** A section is "adopted" only when a matching repo artefact exists or v0.7 explicitly supersedes the v0.1 section. Until `SECTION_REGISTER.md` exists, assume unresolved (ADR-015).
4. **Specification is not implementation.** The blueprint describes intent; the MVP audit (`docs/programme/MVP_AUDIT.md`) records what actually exists.
5. **Cite by section.** Use the form `BLUEPRINT-v0.7.md §38.1` so references survive line changes.

## Status (ADR-015 follow-ups)

- [x] `SECTION_REGISTER.md` — populated: 77 entries (0–74), **16 adopted, 61 unresolved**.
- [x] [Adjudication §§31–43](ADJUDICATION_31_43.md) — **7 adopted, 6 unresolved**; D-022 accepted 2026-11-30.
- [x] §35 layout: [ADR-016](../technology/decisions/ADR-016-repository-layout/README.md) — current tree canonical with named deviations; D-025 accepted 2026-11-30.
- [x] §36–§37 artefacts: `AGENTS.md`, `DEFINITION_OF_DONE.md`, CI floor — D-023 accepted 2026-11-30.
- [x] §43 [invariants register](INVARIANTS_REGISTER.md) — 15 mapped; 0 enforced, 12 partial, 3 not implemented; D-024 accepted 2026-11-30.
- [x] §38 [development sequence](../programme/DEVELOPMENT_SEQUENCE.md) and §40 [development loop](../programme/DEVELOPMENT_LOOP.md) — D-026 accepted 2026-11-30.
- [ ] MVP audit cross-references per section where an artefact exists.
- [x] All §§31–43 adopted. Remaining unresolved sections (11–19, 44–73) are outside the software/governance block.
