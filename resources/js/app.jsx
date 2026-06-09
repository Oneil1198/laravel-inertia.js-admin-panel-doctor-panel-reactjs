import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from "./context/ThemeContext.tsx";
import "@/index.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createInertiaApp({
    resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
         const page = pages[`./Pages/${name}.jsx`]

         if (!page) {
      console.error('Inertia page not found:', name)
      throw new Error(`Page not found: ${name}`)
    }

    return page.default
    },
    setup({ el, App, props }) {
        createRoot(el).render(
            <HelmetProvider>
                <ThemeProvider>
                   <ToastContainer position="top-right" autoClose={4000} />
                    <App {...props} />               
                </ThemeProvider>        
            </HelmetProvider>
        )
    },
})