import { z } from 'zod';
import { defineCommand } from '../../src/core/defineContract.js';
import { defineNamespace } from '../../src/core/defineNamespace.js';
import { defineService } from '../../src/core/defineService.js';
import type { ServiceContract, ServiceShapeOf, ServiceEntriesOf } from '../../src/core/defineService.js';
import type { MergeDependencies } from '../../src/core/serviceFrom.js';

// ── Namespace 01 ──────────────────────────────────────────────────────────────
interface Ns01Repo { findById(id: string): Promise<string> }
const ns01Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns01Repo: Ns01Repo },
  errors: [] as const,
});
const ns01 = defineNamespace({ run: ns01Cmd });

// ── Namespace 02 ──────────────────────────────────────────────────────────────
interface Ns02Repo { listAll(): Promise<string[]> }
const ns02Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns02Repo: Ns02Repo },
  errors: [] as const,
});
const ns02 = defineNamespace({ run: ns02Cmd });

// ── Namespace 03 ──────────────────────────────────────────────────────────────
interface Ns03Repo { save(value: string): Promise<void> }
const ns03Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns03Repo: Ns03Repo },
  errors: [] as const,
});
const ns03 = defineNamespace({ run: ns03Cmd });

// ── Namespace 04 ──────────────────────────────────────────────────────────────
interface Ns04Repo { delete(id: string): Promise<boolean> }
const ns04Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns04Repo: Ns04Repo },
  errors: [] as const,
});
const ns04 = defineNamespace({ run: ns04Cmd });

// ── Namespace 05 ──────────────────────────────────────────────────────────────
interface Ns05Repo { count(): Promise<number> }
const ns05Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns05Repo: Ns05Repo },
  errors: [] as const,
});
const ns05 = defineNamespace({ run: ns05Cmd });

// ── Namespace 06 ──────────────────────────────────────────────────────────────
interface Ns06Repo { exists(id: string): Promise<boolean> }
const ns06Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns06Repo: Ns06Repo },
  errors: [] as const,
});
const ns06 = defineNamespace({ run: ns06Cmd });

// ── Namespace 07 ──────────────────────────────────────────────────────────────
interface Ns07Repo { update(id: string, value: string): Promise<string> }
const ns07Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns07Repo: Ns07Repo },
  errors: [] as const,
});
const ns07 = defineNamespace({ run: ns07Cmd });

// ── Namespace 08 ──────────────────────────────────────────────────────────────
interface Ns08Repo { findByName(name: string): Promise<string> }
const ns08Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns08Repo: Ns08Repo },
  errors: [] as const,
});
const ns08 = defineNamespace({ run: ns08Cmd });

// ── Namespace 09 ──────────────────────────────────────────────────────────────
interface Ns09Repo { paginate(page: number, size: number): Promise<string[]> }
const ns09Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns09Repo: Ns09Repo },
  errors: [] as const,
});
const ns09 = defineNamespace({ run: ns09Cmd });

// ── Namespace 10 ──────────────────────────────────────────────────────────────
interface Ns10Repo { search(query: string): Promise<string[]> }
const ns10Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns10Repo: Ns10Repo },
  errors: [] as const,
});
const ns10 = defineNamespace({ run: ns10Cmd });

// ── Namespace 11 ──────────────────────────────────────────────────────────────
interface Ns11Repo { archive(id: string): Promise<void> }
const ns11Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns11Repo: Ns11Repo },
  errors: [] as const,
});
const ns11 = defineNamespace({ run: ns11Cmd });

// ── Namespace 12 ──────────────────────────────────────────────────────────────
interface Ns12Repo { restore(id: string): Promise<void> }
const ns12Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns12Repo: Ns12Repo },
  errors: [] as const,
});
const ns12 = defineNamespace({ run: ns12Cmd });

// ── Namespace 13 ──────────────────────────────────────────────────────────────
interface Ns13Repo { batch(ids: string[]): Promise<string[]> }
const ns13Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns13Repo: Ns13Repo },
  errors: [] as const,
});
const ns13 = defineNamespace({ run: ns13Cmd });

// ── Namespace 14 ──────────────────────────────────────────────────────────────
interface Ns14Repo { tag(id: string, tag: string): Promise<void> }
const ns14Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns14Repo: Ns14Repo },
  errors: [] as const,
});
const ns14 = defineNamespace({ run: ns14Cmd });

// ── Namespace 15 ──────────────────────────────────────────────────────────────
interface Ns15Repo { untag(id: string, tag: string): Promise<void> }
const ns15Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns15Repo: Ns15Repo },
  errors: [] as const,
});
const ns15 = defineNamespace({ run: ns15Cmd });

// ── Namespace 16 ──────────────────────────────────────────────────────────────
interface Ns16Repo { lock(id: string): Promise<boolean> }
const ns16Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns16Repo: Ns16Repo },
  errors: [] as const,
});
const ns16 = defineNamespace({ run: ns16Cmd });

// ── Namespace 17 ──────────────────────────────────────────────────────────────
interface Ns17Repo { unlock(id: string): Promise<boolean> }
const ns17Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns17Repo: Ns17Repo },
  errors: [] as const,
});
const ns17 = defineNamespace({ run: ns17Cmd });

// ── Namespace 18 ──────────────────────────────────────────────────────────────
interface Ns18Repo { clone(id: string): Promise<string> }
const ns18Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns18Repo: Ns18Repo },
  errors: [] as const,
});
const ns18 = defineNamespace({ run: ns18Cmd });

// ── Namespace 19 ──────────────────────────────────────────────────────────────
interface Ns19Repo { merge(id1: string, id2: string): Promise<string> }
const ns19Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns19Repo: Ns19Repo },
  errors: [] as const,
});
const ns19 = defineNamespace({ run: ns19Cmd });

// ── Namespace 20 ──────────────────────────────────────────────────────────────
interface Ns20Repo { split(id: string): Promise<string[]> }
const ns20Cmd = defineCommand({
  input: z.object({ id: z.string() }),
  output: z.object({ result: z.string() }),
  dependencies: {} as { ns20Repo: Ns20Repo },
  errors: [] as const,
});
const ns20 = defineNamespace({ run: ns20Cmd });

// ── Service definition ────────────────────────────────────────────────────────
const LargeServiceContract = defineService({
  ns01, ns02, ns03, ns04, ns05,
  ns06, ns07, ns08, ns09, ns10,
  ns11, ns12, ns13, ns14, ns15,
  ns16, ns17, ns18, ns19, ns20,
});

// ── Type exports (exercises the new aliases) ──────────────────────────────────
export type LargeDeps = MergeDependencies<ServiceEntriesOf<typeof LargeServiceContract.contracts>>;
export type LargeShape = ServiceShapeOf<typeof LargeServiceContract.contracts>;
export type LargeContract = ServiceContract<typeof LargeServiceContract.contracts>;

// ── Compile-time assertion: LargeDeps must contain all 20 dep keys ────────────
type _CheckAllDeps = {
  ns01Repo: Ns01Repo;
  ns02Repo: Ns02Repo;
  ns03Repo: Ns03Repo;
  ns04Repo: Ns04Repo;
  ns05Repo: Ns05Repo;
  ns06Repo: Ns06Repo;
  ns07Repo: Ns07Repo;
  ns08Repo: Ns08Repo;
  ns09Repo: Ns09Repo;
  ns10Repo: Ns10Repo;
  ns11Repo: Ns11Repo;
  ns12Repo: Ns12Repo;
  ns13Repo: Ns13Repo;
  ns14Repo: Ns14Repo;
  ns15Repo: Ns15Repo;
  ns16Repo: Ns16Repo;
  ns17Repo: Ns17Repo;
  ns18Repo: Ns18Repo;
  ns19Repo: Ns19Repo;
  ns20Repo: Ns20Repo;
};

// This must compile. If LargeDeps collapses to unknown, it fails.
declare const deps: LargeDeps;
const _check: _CheckAllDeps = deps;
void _check;
