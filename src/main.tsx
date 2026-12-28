import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { Root } from './Root.tsx'

const container = document.getElementById('root')!

// `npm run build` prerenders the page into #root. The dev server leaves it empty.
if (container.firstElementChild) hydrateRoot(container, <Root />)
else createRoot(container).render(<Root />)
