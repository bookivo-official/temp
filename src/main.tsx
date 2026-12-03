import { useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { Header, Footer } from "./shared";
import {
  Home,
  Discover,
  Studio,
  Feature,
  Pricing,
  Help,
  Journal,
  Start,
  Login,
  Missing,
} from "./pages";
import "./style.css";
function App() {
  const loc = useLocation(),
    type = useNavigationType(),
    main = useRef<HTMLElement>(null),
    previous = useRef(loc.pathname);
  useLayoutEffect(() => {
    document.title =
      (main.current
        ?.querySelector("h1")
        ?.innerText?.replace(/\s+/g, " ")
        .trim() || "Independent creative studios") + " | Studioleaf";
    if (loc.hash) {
      document
        .getElementById(decodeURIComponent(loc.hash.slice(1)))
        ?.scrollIntoView();
    } else if (loc.pathname !== previous.current) {
      if (type !== "POP") window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    previous.current = loc.pathname;
  }, [loc, type]);
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} ref={main}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="discover" element={<Discover />} />
          <Route path="categories/:slug" element={<Discover />} />
          <Route path="studio/:id/:tab?" element={<Studio />} />
          <Route path="studio/:id/:tab/:postId" element={<Studio />} />
          <Route path="features/:slug" element={<Feature />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="journal" element={<Journal />} />
          <Route path="help" element={<Help />} />
          <Route path="login" element={<Login />} />
          <Route path="start" element={<Start />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
import "./reel.css";
import "./interactions.css";
