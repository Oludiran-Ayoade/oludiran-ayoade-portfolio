import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/poppins/800.css'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

createRoot(document.getElementById("root")!).render(<App />);
