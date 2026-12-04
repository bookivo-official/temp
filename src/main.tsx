import { useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { Topbar, SiteFooter, PrivacyCard } from "./Chrome";
import { EditorialHome, DetailPage, PricePage } from "./Marketing";
import {
  Rail,
  Results,
  Account,
  Guide,
  OldSearch,
  guidePaths,
} from "./Experience";
import { Discover, Studio, Feature, Help, Journal, Missing } from "./pages";
import "./style.css";
import "./editorial.css";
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
        .trim() || "Independent creative studios") + " | Patreon";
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
  const appShell =
    /^\/(studio|cw|explore|discover|categories|search)(\/|$)/.test(
      loc.pathname,
    );
  const account = /^\/(login|create|start)\/?$/.test(loc.pathname);
  return (
    <div className={appShell ? "app-shell" : account ? "account" : "marketing"}>
      {appShell ? <Rail /> : !account && <Topbar />}
      <main id="main" tabIndex={-1} ref={main}>
        <Routes>
          <Route index element={<EditorialHome />} />
          <Route path="discover" element={<Discover />} />
          <Route path="categories/:slug" element={<Discover />} />
          <Route path="studio/:id/:tab?" element={<Studio />} />
          <Route path="studio/:id/:tab/:postId" element={<Studio />} />
          <Route path="features/:slug" element={<Feature />} />
          <Route path="pricing" element={<PricePage />} />
          <Route path="journal" element={<Journal />} />
          <Route path="help" element={<Help />} />
          <Route path="login" element={<Account login />} />
          <Route path="start" element={<Account />} />
          <Route path="create" element={<Account />} />
          <Route path="explore" element={<Discover />} />
          <Route path="explore/search" element={<Results />} />
          <Route path="search" element={<OldSearch />} />
          <Route
            path="creators/:slug"
            element={<DetailPage kind="category" />}
          />
          <Route path="product/:slug" element={<DetailPage kind="product" />} />
          <Route path="cw/PatreonforCreators" element={<Journal />} />
          <Route path="collection/:id" element={<Guide />} />
          <Route path="cw/:id/:tab?" element={<Studio />} />
          <Route path="cw/:id/posts/:postId" element={<Studio />} />
          {guidePaths.map((p) => (
            <Route key={p} path={p} element={<Guide />} />
          ))}
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      {!appShell && !account && (
        <>
          <SiteFooter />
          <PrivacyCard />
        </>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
import "./reel.css";
import "./interactions.css";
