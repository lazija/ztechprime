import { StrictMode } from 'react'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'

export function Root() {
  return (
    <StrictMode>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </StrictMode>
  )
}
