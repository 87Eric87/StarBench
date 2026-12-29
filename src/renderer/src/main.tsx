// GPL-3.0-only with additional permission under section 7. See LICENSES/StarBench-Plugin-Exception-1.0.txt.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { PluginUiProvider } from './PluginUi.tsx'
import { presentUiText, selectUiLanguage } from '../../shared/ui-text.ts'
import './styles.css'

// Everything this page looks up is for the person in front of it (ui-text.ts).
presentUiText()
// The first thing it draws is in the language already.
selectUiLanguage(window.harness.openedIn)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PluginUiProvider>
      <App />
    </PluginUiProvider>
  </StrictMode>
)
