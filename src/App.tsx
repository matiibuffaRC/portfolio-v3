import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";

// Header y footer
import Header from "./components/header/Header.tsx";
import Footer from "./components/footer/Footer.tsx";
import type { ThemeOrigin } from "./components/header/HeaderShared.tsx";

// Secciones
import Hero from "./components/home/Hero.tsx";
import Projects from "./components/home/projects/Projects.tsx";
import Services from "./components/home/Services.tsx";
import ProcessCase from "./components/home/ProcessCase.tsx";
import Experience from "./components/home/Experience.tsx";
import AboutMe from "./components/home/AboutMe.tsx";
import TechCarousel from "./components/home/TechCarousel.tsx";
import Contact from "./components/home/Contact.tsx";

// UI global
import ScrollProgress from "./components/ui/ScrollProgress.tsx";
import Toaster from "./components/ui/Toaster.tsx";
import { useSpotlight } from "./hooks/useSpotlight.ts";
import { prefersReducedMotion } from "./hooks/useInView.ts";

function App() {
    const [open, setOpen] = useState<boolean>(false);
    // La preferencia se lee al crear el estado (y el script de index.html ya aplicó
    // la clase antes del primer pintado), así no hay parpadeo claro/oscuro al cargar.
    const [dark, setDark] = useState<boolean>(() => {
        // Sin preferencia guardada, se respeta el tema del sistema operativo
        try {
            const saved = localStorage.getItem("theme");
            if (saved) return saved === "dark";
        } catch {
            // almacenamiento no disponible
        }
        return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    });

    useSpotlight();

    // aplicar cambios
    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
            // almacenamiento no disponible (modo privado, etc.)
        }
    }, [dark]);

    // Cambio de tema con un círculo que se expande desde el botón (View Transitions API).
    // Si el navegador no la soporta o se prefiere menos movimiento, el cambio es directo.
    const toggleTheme = useCallback((origin?: ThemeOrigin) => {
        const next = !document.documentElement.classList.contains("dark");
        const apply = () => {
            flushSync(() => setDark(next));
            document.documentElement.classList.toggle("dark", next);
        };

        if (!document.startViewTransition || prefersReducedMotion()) {
            apply();
            return;
        }

        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? window.innerHeight / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = document.startViewTransition(apply);
        transition.ready
            .then(() => {
                document.documentElement.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
                );
            })
            .catch(() => {
                // la transición se omitió: el tema igual quedó aplicado
            });
    }, []);

    return (
        <>
            <a href="#contenido-principal" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-300 focus:rounded focus:bg-[#151B23] focus:px-4 focus:py-2 focus:text-white" >
                Saltar al contenido principal
            </a>
            <ScrollProgress />
            <Header
                open={open}
                setOpen={setOpen}
                dark={dark}
                toggleTheme={toggleTheme}
            />
            <main id="contenido-principal" tabIndex={-1}>
                <Hero />
                <Projects />
                <Services />
                <ProcessCase />
                <Experience />
                <AboutMe />
                <TechCarousel dark={dark} />
                <Contact />
            </main>
            <Footer />
            <Toaster />
        </>
    );
}

export default App;
