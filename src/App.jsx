import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Cursor from "./components/Cursor";
import Aurora from "./components/Aurora";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import PageWrap from "./components/PageWrap";

import Home from "./pages/Home";
import Services from "./pages/Services";
import CategoryPage from "./pages/CategoryPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";
import AdminPage from "./pages/AdminPage";
import NotFound from "./pages/NotFound";

import { categories, services } from "./data";

const SITE = "QuantAI";
const DEFAULT_DESC =
  "QuantAI builds intelligent digital experiences - modern websites, web apps and AI-powered tools for small businesses in the US and Europe. Every project starts with a free quote and honest pricing.";

function pageMeta(pathname) {
  if (pathname === "/") return { title: `${SITE} | AI & Web Engineering`, desc: DEFAULT_DESC };
  if (pathname === "/services") return { title: `Services - ${SITE}`, desc: "Website Development, AI Assistants and AI & Automation: eight services with clear packages and a free quote." };
  if (pathname === "/about") return { title: `About - ${SITE}`, desc: DEFAULT_DESC };
  if (pathname === "/contact") return { title: `Contact - ${SITE}`, desc: "Tell us about your idea and we will reply within 24 hours with a plan and a free quote." };
  if (pathname === "/admin") return { title: `Admin - ${SITE}`, desc: DEFAULT_DESC };
  const catSlug = pathname.replace("/services/", "");
  const cat = categories.find((c) => c.slug === catSlug);
  if (cat) return { title: `${cat.title} - ${SITE}`, desc: cat.desc };
  const svc = services.find((s) => s.slug === catSlug);
  if (svc) return { title: `${svc.title} - ${SITE}`, desc: svc.desc };
  return { title: `Page not found - ${SITE}`, desc: DEFAULT_DESC };
}

function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", meta.desc);
  }, [pathname]);
}

function Seo() {
  useSeo();
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <Seo />
      <Cursor />
      <Aurora />
      <ScrollProgress />

      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrap><Home /></PageWrap>} />
          <Route path="/services" element={<PageWrap><Services /></PageWrap>} />
          <Route path="/services/website-development" element={<PageWrap><CategoryPage /></PageWrap>} />
          <Route path="/services/ai-assistants" element={<PageWrap><CategoryPage /></PageWrap>} />
          <Route path="/services/ai-automation" element={<PageWrap><CategoryPage /></PageWrap>} />
          <Route path="/services/:slug" element={<PageWrap><ServiceDetail /></PageWrap>} />
          <Route path="/about" element={<PageWrap><About /></PageWrap>} />
          <Route path="/contact" element={<PageWrap><Contact /></PageWrap>} />
          <Route path="/admin" element={<PageWrap><AdminPage /></PageWrap>} />
          <Route path="*" element={<PageWrap><NotFound /></PageWrap>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <Chatbot />
    </>
  );
}
