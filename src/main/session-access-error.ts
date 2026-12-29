// GPL-3.0-only with additional permission under section 7. See LICENSES/StarBench-Plugin-Exception-1.0.txt.
import { sessionHeldText } from '../shared/own-files.ts'
import { ui } from '../shared/ui-text.ts'
import { InterfaceError } from './interface-language.ts'

/** Only failures from the session store receive this tag. Plugin callers use it independent of the interface language. */
export class SessionAccessError extends InterfaceError {
  readonly kind: 'held' | 'missing' | 'invalid'

  constructor(kind: SessionAccessError['kind']) {
    super(kind === 'held' ? sessionHeldText : () => kind === 'missing' ? ui('This session no longer exists.') : ui('Invalid session id'))
    this.kind = kind
  }
}
