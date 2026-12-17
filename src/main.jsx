import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { NotesProvider } from './NotesContext.jsx'
import Note from './Notes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NotesProvider>
      <Note />
    </NotesProvider>
  </StrictMode>,
)
