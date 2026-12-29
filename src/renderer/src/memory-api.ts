// GPL-3.0-only with additional permission under section 7. See LICENSES/StarBench-Plugin-Exception-1.0.txt.
// The page's way to the memory: `window.memory`, put there by the preload script beside
// `window.harness` (src/preload/index.ts).

import type { MemoryApi } from '../../shared/memory.ts'

declare global {
  interface Window {
    memory: MemoryApi
  }
}

export const memoryApi: MemoryApi = window.memory
