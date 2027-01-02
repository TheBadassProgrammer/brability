import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BlogInsightJob from './sections/blog-insight-job.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BlogInsightJob />
  </StrictMode>,
)
