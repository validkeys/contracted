---
"@validkeys/contracted": minor
---

fix(defineService): resolve TS7056 declaration serialization failure on large aggregate services

**What changed**

- `src/core/serviceFrom.ts`: relaxed `T extends Record<string, ServiceEntry>` to
  `T extends Record<string, any>` on `MergeDependencies`, `MergeErrors`,
  `ServiceWithContracts`, `CurriedService`, `ServiceDependencies`, and `ServiceErrors`.
  The constraint was defensive, not load-bearing — the internal conditional bodies
  already operate on `T[K]` values directly.

- `src/core/defineService.ts`: exported two new named type aliases —
  `ServiceEntriesOf<T>` (wraps `ImplementedContractsFrom<T>`) and
  `ServiceShapeOf<T>` (wraps `ServiceWithContracts<ServiceEntriesOf<T>>`).
  These short names prevent the declaration emitter from re-expanding the full
  mapped type inline, keeping `.d.ts` output well under the TS7056 threshold
  even for 20+ namespace aggregate services.

- `src/core/defineService.ts`: removed `ToServiceEntries` (now dead code).
  `ServiceContract<T>` passes `ImplementedContractsFrom<T>` directly to the
  utility types via `ServiceEntriesOf<T>`.

**New exports**

- `ServiceEntriesOf<T>` — stable type alias for `ImplementedContractsFrom<T>`
- `ServiceShapeOf<T>` — stable type alias for the runtime service shape

**Breaking changes**: none. `serviceFrom()` and `serviceFromSimple()` signatures
are unchanged. `ToServiceEntries` was `type` (not `export type`), so no caller
could reference it.
