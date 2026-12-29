// GPL-3.0-only with additional permission under section 7. See LICENSES/StarBench-Plugin-Exception-1.0.txt.
import type { HarnessApi } from '../../shared/types.ts'

declare global {
  interface Window {
    harness: HarnessApi
  }
}
