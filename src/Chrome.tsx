import { StoreBadges } from "./StoreBadges";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { menus } from "./catalog";
import { findCreators, photo } from "./data";
import { Logo, Icon, Overlay, RollLabel } from "./shared";

export function Topbar() {
  const [panel, setPanel] = useState(""),
    [mobile, setMobile] = useState(false),
    [search, setSearch] = useState(false),
    [q, setQ] = useState(""),
    [scrolled, setScrolled] = useState(window.scrollY > 16);
  const location = useLocation(),
    navigate = useNavigate(),
    box = useRef<HTMLElement>(null),
    input = useRef<HTMLInputElement>(null),
    finder = useRef<HTMLButtonElement>(null),
    back = useRef<HTMLButtonElement>(null),
    prior = useRef("");
  const active = menus.find((m) => m.label === panel);
  const matches = q.trim() ? findCreators(q).slice(0, 5) : [];
  const immersive = /^(\/$|\/creators\/|\/product\/|\/pricing\/?$)/.test(
    location.pathname,
  );
  function endSearch(focus = false) {
    setQ("");
    setSearch(false);
    if (focus) requestAnimationFrame(() => finder.current?.focus());
  }
  useEffect(() => {
    setPanel("");
    setMobile(false);
    endSearch();
  }, [location.key]);
  useEffect(() => {
    const tick = () => setScrolled(window.scrollY > 16);
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    const mq = matchMedia("(max-width:768px)");
    const reset = () => {
      setPanel("");
      setMobile(false);
      endSearch();
    };
    mq.addEventListener("change", reset);
    return () => {
      window.removeEventListener("scroll", tick);
      mq.removeEventListener("change", reset);
    };
  }, []);
  useLayoutEffect(() => {
    if (search) input.current?.focus();
  }, [search]);
  useLayoutEffect(() => {
    if (!mobile) return;
    if (panel) back.current?.focus();
    else if (prior.current) {
      box.current
        ?.querySelector<HTMLButtonElement>(
          '[data-mobile="' + prior.current + '"]',
        )
        ?.focus();
      prior.current = "";
    }
  }, [panel, mobile]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) {
        setPanel("");
        endSearch();
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const searchURL =
    "/explore/search?" + new URLSearchParams({ query: q.trim() });
  return (
    <header
      className={
        "topbar " +
        (immersive && !scrolled && !panel && !mobile ? "glass" : "paper") +
        (search ? " searching" : "")
      }
      ref={box}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !mobile) setPanel("");
      }}
      onBlur={(e) => {
        if (
          !mobile &&
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget as Node)
        ) {
          setPanel("");
          endSearch();
        }
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || mobile) return;
        if (search) {
          if (q) {
            setQ("");
            input.current?.focus();
          } else endSearch(true);
        } else if (panel) {
          box.current
            ?.querySelector<HTMLButtonElement>('[data-trigger="' + panel + '"]')
            ?.focus();
          setPanel("");
        }
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className={"top-row " + (scrolled ? "past-hero" : "")}>
        <button
          className="hamb"
          aria-label="Open navigation"
          onClick={() => {
            endSearch();
            setPanel("");
            setMobile(true);
          }}
        >
          <Icon name="menu" />
        </button>
        <nav className="top-nav" aria-label="Main navigation">
          {menus.map((m) => (
            <button
              data-trigger={m.label}
              key={m.label}
              aria-expanded={m.label === panel}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  endSearch();
                  setPanel(m.label);
                }
              }}
              onClick={() => {
                endSearch();
                setPanel(m.label);
              }}
              onKeyDown={(e) => {
                if (
                  e.key === "ArrowDown" ||
                  (e.key === "Tab" && !e.shiftKey && panel === m.label)
                ) {
                  e.preventDefault();
                  setPanel(m.label);
                  requestAnimationFrame(() =>
                    box.current
                      ?.querySelector<HTMLAnchorElement>(".nav-drop a")
                      ?.focus(),
                  );
                }
              }}
            >
              <RollLabel>{m.label}</RollLabel>
            </button>
          ))}
          <Link
            className="nav-outline"
            to="/collection/700928?view=condensed"
            onPointerEnter={() => setPanel("")}
          >
            <RollLabel>Updates</RollLabel>
          </Link>
        </nav>
        <Logo />
        <div className="top-right">
          <div className="finder">
            {!search && (
              <button
                className="finder-open nav-outline"
                ref={finder}
                aria-label="Find a Creator"
                onClick={() => {
                  setPanel("");
                  setSearch(true);
                }}
              >
                <Icon name="search" size={15} /> Find a Creator
              </button>
            )}
            {search && (
              <form
                className="finder-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate(searchURL);
                }}
              >
                <Icon name="search" size={17} />
                <input
                  aria-label="Find a Creator"
                  placeholder="Find a creator"
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => endSearch(true)}
                >
                  <Icon name="close" size={16} />
                </button>
              </form>
            )}
            {search && matches.length > 0 && (
              <div className="suggestions">
                {matches.map((c) => (
                  <Link to={"/studio/" + c.id} key={c.id}>
                    <img src={photo(c)} alt="" />
                    <span>
                      <b>{c.name}</b>
                      <small>{c.tag}</small>
                    </span>
                  </Link>
                ))}
                <Link to={searchURL}>See all results →</Link>
              </div>
            )}
          </div>
          <Link className="nav-outline top-login" to="/login">
            <RollLabel>Log in</RollLabel>
          </Link>
          <Link className="top-cta" to="/create">
            <RollLabel>Get Started</RollLabel>
          </Link>
        </div>
      </div>
      {active && !mobile && (
        <nav className="nav-drop" aria-label={active.label}>
          {active.columns.map((c) => (
            <div key={c.url}>
              <Link to={c.url}>{c.label}</Link>
              {c.links?.map(([n, u]) => (
                <Link to={u} key={u + n}>
                  {n}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      )}
      {mobile && (
        <Overlay
          title={panel || "Navigation"}
          variant="mobile-sheet ed-mobile"
          close={() => {
            setMobile(false);
            setPanel("");
          }}
        >
          {active ? (
            <>
              <button
                className="back-btn"
                ref={back}
                onClick={() => {
                  prior.current = panel;
                  setPanel("");
                }}
              >
                ← Back
              </button>
              <nav>
                {active.columns.map((c) => (
                  <div key={c.url}>
                    <Link to={c.url}>{c.label}</Link>
                    {c.links?.map(([n, u]) => (
                      <Link key={n} to={u}>
                        {n}
                      </Link>
                    ))}
                  </div>
                ))}
              </nav>
            </>
          ) : (
            <nav>
              {menus
                .filter((m) => m.label !== "Pricing")
                .map((m) => (
                  <button
                    data-mobile={m.label}
                    key={m.label}
                    onClick={() => setPanel(m.label)}
                  >
                    {m.label} <span>→</span>
                  </button>
                ))}
              <Link to="/collection/700928?view=condensed">Updates</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/create">Get Started</Link>
              <StoreBadges />
            </nav>
          )}
        </Overlay>
      )}
    </header>
  );
}

const options = {
  language: ["English (United States)", "English (United Kingdom)"],
  region: ["United States", "United Kingdom", "India"],
  currency: ["USD", "GBP", "INR"],
};
type Preference = keyof typeof options;
function preference(k: Preference) {
  try {
    return localStorage.getItem("studioleaf:" + k) || options[k][0];
  } catch {
    return options[k][0];
  }
}
function persist(k: string, v: string) {
  try {
    localStorage.setItem("studioleaf:" + k, v);
  } catch {
    /* Private browsing keeps this choice in memory. */
  }
}
export function tierPrice(usd: number) {
  const unit = preference("currency");
  const rate = unit === "GBP" ? 0.8 : unit === "INR" ? 85 : 1;
  return new Intl.NumberFormat(
    preference("language").includes("Kingdom") ? "en-GB" : "en-US",
    { style: "currency", currency: unit, maximumFractionDigits: 0 },
  ).format(Math.round(usd * rate));
}
export function PrivacyCard() {
  const [visible, set] = useState(() => {
    try {
      return !localStorage.getItem("studioleaf:privacy");
    } catch {
      return true;
    }
  });
  useEffect(() => {
    const open = () => set(true);
    window.addEventListener("studioleaf-privacy", open);
    return () => window.removeEventListener("studioleaf-privacy", open);
  }, []);
  if (!visible) return null;
  return (
    <aside className="privacy-box" aria-label="Privacy Settings">
      <strong>Privacy Settings</strong>
      <p>
        Choose whether to allow optional cookies. Your studio drafts and
        preferences stay on this device.{" "}
        <Link to="/policy/cookies" onClick={() => set(false)}>
          Cookie policy
        </Link>
      </p>
      {["Accept", "Decline"].map((c) => (
        <button
          key={c}
          onClick={() => {
            persist("privacy", c);
            set(false);
          }}
        >
          {c}
        </button>
      ))}
    </aside>
  );
}
export function SiteFooter() {
  const [expanded, setExpanded] = useState(""),
    [pref, setPref] = useState<Preference | null>(null),
    [draft, setDraft] = useState(""),
    [values, setValues] = useState(() => ({
      language: preference("language"),
      region: preference("region"),
      currency: preference("currency"),
    }));
  const groups = [
    menus[0],
    {
      label: "Features",
      columns: [
        ["Create on your terms", "/product/create"],
        ["Where real community thrives", "/product/online-community"],
        ["Grow your community", "/product/grow"],
        ["Support for your business", "/product/manage-business"],
        ["Earning made easy", "/product/digital-products"],
        ["Start a membership", "/product/paid-membership"],
        ["Set up a shop", "/product/digital-products"],
      ].map(([label, url]) => ({ label, url })),
    },
    menus[2],
    menus[3],
    {
      label: "Company",
      columns: [
        ["About", "/about"],
        ["Press", "https://news.patreon.com/"],
        ["Careers", "https://www.patreon.com/careers"],
        ["Terms of Use & policies", "https://www.patreon.com/policy/legal"],
        ["Privacy policy", "https://privacy.patreon.com/"],
        ["Cookie policy", "/policy/cookies"],
        ["Accessibility", "/policy/accessibility"],
        ["Impressum", "https://www.patreon.com/policy/impressum"],
        ["Brand assets & guidelines", "/brand"],
      ].map(([label, url]) => ({ label, url })),
    },
  ];
  return (
    <footer className="ed-footer">
      <div className="foot-columns">
        {groups.map((g) => (
          <section
            key={g.label}
            className={expanded === g.label ? "expanded" : ""}
          >
            <h2>{g.label}</h2>
            <button
              aria-expanded={expanded === g.label}
              onClick={() => setExpanded(expanded === g.label ? "" : g.label)}
            >
              {g.label}
              <Icon name="down" size={16} />
            </button>
            <ul>
              {g.columns.map((c) => (
                <li key={c.label}>
                  <Link to={c.url}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="footer-lower">
        <StoreBadges />
        <nav aria-label="Social media" className="social-links">
          {[
            ["𝕏", "X", "https://x.com/patreon"],
            ["f", "Facebook", "https://www.facebook.com/patreon"],
            ["◎", "Instagram", "https://www.instagram.com/patreon"],
            ["▶", "YouTube", "https://www.youtube.com/c/Patreon"],
            ["in", "LinkedIn", "https://www.linkedin.com/company/patreon"],
          ].map(([mark, name, url]) => (
            <a key={name} aria-label={name} href={url}>
              {mark}
            </a>
          ))}
        </nav>
      </div>
      <div className="locale-pills">
        {(Object.keys(options) as Preference[]).map((k) => (
          <button
            key={k}
            aria-label={"Choose your " + k + ": " + values[k]}
            onClick={() => {
              setDraft(values[k]);
              setPref(k);
            }}
          >
            {values[k]} <Icon name="down" size={13} />
          </button>
        ))}
      </div>
      <div className="legal-line">
        <span>© Patreon</span>
        <button
          onClick={() => window.dispatchEvent(new Event("studioleaf-privacy"))}
        >
          Privacy settings
        </button>
      </div>
      {pref && (
        <Overlay
          title={"Choose your " + pref}
          close={() => setPref(null)}
          variant="locale-modal"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              persist(pref, draft);
              setValues({ ...values, [pref]: draft });
              if (pref === "language")
                document.documentElement.lang = draft.includes("Kingdom")
                  ? "en-GB"
                  : "en-US";
              setPref(null);
            }}
          >
            <label>
              Select your {pref}
              <select
                data-initial-focus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              >
                {options[pref].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <button className="ed-pill solid">Save &amp; Update</button>
            <button
              type="button"
              className="ed-pill"
              onClick={() => setPref(null)}
            >
              Cancel
            </button>
          </form>
        </Overlay>
      )}
    </footer>
  );
}
