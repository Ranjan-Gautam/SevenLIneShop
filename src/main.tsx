import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {GoogleOAuthProvider} from '@react-oauth/google'

const CLIENT_ID="174642264813-s4gifcc7d7cniffdn00bjaet5o7re7nm.apps.googleusercontent.com"
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={CLIENT_ID}>
    <App />
   </GoogleOAuthProvider>
  </StrictMode>
)
