import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Core } from '@ag.ds-next/react/core'
import { agdTheme } from './agdTheme.ts'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Core theme={agdTheme}>
      <App />
    </Core>
  </StrictMode>,
)
