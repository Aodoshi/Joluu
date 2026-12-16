import { LanguageProvider } from '@/shared/lib/i18n'
import { Router } from './router/Router'

export function App() {
  return (
    <LanguageProvider>
      <Router />
    </LanguageProvider>
  )
}
