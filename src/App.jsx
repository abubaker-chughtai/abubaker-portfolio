import { useCallback, useEffect, useState } from "react";
import About from "./components/About.jsx";
import CommandMenu from "./components/CommandMenu.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import NotesPreview from "./components/NotesPreview.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import { caseStudies } from "./data/caseStudies.js";
import { notesBySlug } from "./data/notes.js";
import CaseStudyPage from "./pages/CaseStudyPage.jsx";
import NoteArticlePage from "./pages/NoteArticlePage.jsx";
import NotesPage from "./pages/NotesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { RouterProvider, useRouter } from "./utils/router.js";
import { useTheme } from "./utils/theme.js";

const HOME_TITLE = "Abubaker Chughtai — Full-Stack Engineer & Product Builder";
const NOTES_TITLE = "Engineering Notes — Abubaker Chughtai";
const NOT_FOUND_TITLE = "Page Not Found — Abubaker Chughtai";

function PortfolioShell() {
  const { path } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);

  const openCommandMenu = useCallback(() => setCommandOpen(true), []);
  const closeCommandMenu = useCallback(() => setCommandOpen(false), []);

  // Mark JS ready for progressive reveal & attach Ctrl/Cmd+K shortcut
  useEffect(() => {
    document.documentElement.classList.add("js-ready");

    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Update document title on client-side route transitions
  useEffect(() => {
    if (path === "/") {
      document.title = HOME_TITLE;
    } else if (path === "/work/schoolos-ai/") {
      document.title = caseStudies["schoolos-ai"].seoTitle;
    } else if (path === "/work/buildcalcs/") {
      document.title = caseStudies.buildcalcs.seoTitle;
    } else if (path === "/work/skybizz/") {
      document.title = caseStudies.skybizz.seoTitle;
    } else if (path === "/notes/") {
      document.title = NOTES_TITLE;
    } else if (path.startsWith("/notes/")) {
      const slug = path.replace(/^\/notes\/|\/$/g, "");
      document.title = notesBySlug[slug]?.seoTitle || NOT_FOUND_TITLE;
    } else {
      document.title = NOT_FOUND_TITLE;
    }
  }, [path]);

  const renderRoute = () => {
    if (path === "/") {
      return (
        <div className="nb-page-enter">
          <Hero />
          <Projects />
          <NotesPreview />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </div>
      );
    }
    if (path === "/work/schoolos-ai/") {
      return <CaseStudyPage slug="schoolos-ai" />;
    }
    if (path === "/work/buildcalcs/") {
      return <CaseStudyPage slug="buildcalcs" />;
    }
    if (path === "/work/skybizz/") {
      return <CaseStudyPage slug="skybizz" />;
    }
    if (path === "/notes/") {
      return <NotesPage />;
    }
    if (path.startsWith("/notes/")) {
      const slug = path.replace(/^\/notes\/|\/$/g, "");
      if (notesBySlug[slug]) {
        return <NoteArticlePage slug={slug} />;
      }
    }
    return <NotFoundPage />;
  };

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandMenu={openCommandMenu}
      />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {renderRoute()}
      </main>
      <Footer />
      <CommandMenu
        open={commandOpen}
        onClose={closeCommandMenu}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}

export default function App({ initialPath = "/" }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <PortfolioShell />
    </RouterProvider>
  );
}
