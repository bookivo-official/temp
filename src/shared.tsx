import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  categories,
  creators,
  features,
  findCreators,
  photo,
  categoryOf,
  type Creator,
} from "./data";

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const shapes: Record<string, ReactNode> = {
    play: <path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none" />,
    pause: <path d="M8 5v14m8-14v14" strokeWidth="3" />,
    search: (
      <>
        <circle cx="10" cy="10" r="6.8" />
        <path d="m15.2 15.2 5 5" />
      </>
    ),
    down: <path d="m6 9 6 6 6-6" />,
    next: <path d="m9 5 7 7-7 7" />,
    prev: <path d="m15 5-7 7 7 7" />,
    menu: (
      <>
        <path d="M3 7h18M3 16h18" />
      </>
    ),
    close: <path d="m5 5 14 14M19 5 5 19" />,
    leaf: (
      <>
        <path d="M4 18C0 5 10 3 21 3c0 11-6 18-17 15Z" />
        <path d="m4 20 11-11" />
      </>
    ),
    pen: (
      <>
        <path d="m4 15 11-11 5 5L9 20l-6 1Z" />
        <path d="m13 6 5 5" />
      </>
    ),
    book: (
      <>
        <path d="M3 5c4-1 6-1 9 1 3-2 6-2 9-1v14c-4-1-6-1-9 1-3-2-5-2-9-1ZM12 6v14" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M2 20c1-8 13-8 14 0M16 5c4 0 5 6 0 6m2 4c3 1 4 3 4 5" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    check: <path d="m4 12 5 5L20 6" />,
    plus: <path d="M12 4v16M4 12h16" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[name]}
    </svg>
  );
}
export function Logo() {
  return (
    <Link className="logo" aria-label="Studioleaf home" to="/">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        width="31"
        height="31"
        fill="currentColor"
      >
        <path d="M2 9c11 0 17 5 16 15C8 24 2 19 2 9Zm18 9C17 8 23 3 33 2c0 9-5 15-13 16Zm-3 15c0-9 6-14 16-15-1 10-6 15-16 15Z" />
      </svg>
      <span>Studioleaf</span>
    </Link>
  );
}
export function Kicker({ children }: { children: ReactNode }) {
  return <div className="kicker">{children}</div>;
}
export function Card({ c }: { c: Creator }) {
  return (
    <Link className="creator-card" to={"/studio/" + c.id}>
      <div className="card-image">
        <img
          src={photo(c)}
          alt={c.alt}
          loading="lazy"
          width="720"
          height="500"
        />
      </div>
      <div className="card-info">
        <Kicker>{categoryOf(c).singular}</Kicker>
        <h3>{c.name}</h3>
        <p>{c.tag}</p>
      </div>
    </Link>
  );
}
const groups: { name: string; items: [string, string][] }[] = [
  {
    name: "Explore",
    items: [
      ["All studios", "/discover"],
      ...categories.map(
        (c) => [c.name, "/categories/" + c.slug] as [string, string],
      ),
    ],
  },
  {
    name: "For creators",
    items: features.map((f) => [f.name, "/features/" + f.slug]),
  },
  {
    name: "Pricing",
    items: [
      ["How pricing works", "/pricing"],
      ["Compare memberships", "/pricing#memberships"],
    ],
  },
  {
    name: "Resources",
    items: [
      ["Help desk", "/help"],
      ["Studio journal", "/journal"],
      ["Opening a studio", "/help#opening-a-studio"],
    ],
  },
];
export function Overlay({
  title,
  close,
  children,
  variant = "",
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  variant?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!;
    const trigger = document.activeElement as HTMLElement | null;
    d.showModal();
    d.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = prev;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className={"overlay " + variant}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="dialog-top">
        <strong>{title}</strong>
        <button
          type="button"
          className="icon-btn"
          aria-label={"Close " + title}
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function Search({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const results = findCreators(q);
  return (
    <Overlay title="Find a creator" close={close}>
      <form
        className="search-field"
        onSubmit={(e) => {
          e.preventDefault();
          close();
          nav(
            "/discover" +
              (q.trim() ? "?q=" + encodeURIComponent(q.trim()) : ""),
          );
        }}
      >
        <Icon name="search" />
        <input
          data-initial-focus
          aria-label="Search creators"
          placeholder="Search names, disciplines, or materials"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </form>
      <p className="eyeline" aria-live="polite">
        {q
          ? results.length +
            " matching " +
            (results.length === 1 ? "studio" : "studios")
          : "Studios to visit"}
      </p>
      <div className="search-results">
        {results.slice(0, 5).map((c) => (
          <Link onClick={close} to={"/studio/" + c.id} key={c.id}>
            <img src={photo(c)} alt="" />
            <span>
              <strong>{c.name}</strong>
              <small>{categoryOf(c).singular}</small>
            </span>
            <Icon name="next" size={16} />
          </Link>
        ))}
      </div>
      {!results.length && (
        <div className="empty">
          <h3>No studios found</h3>
          <p>Try a discipline like music or a material like ink.</p>
          <button className="text-button" onClick={() => setQ("")}>
            Clear search
          </button>
        </div>
      )}
      <Link
        className="full-link"
        onClick={close}
        to={"/discover" + (q ? "?q=" + encodeURIComponent(q) : "")}
      >
        View directory
      </Link>
    </Overlay>
  );
}
export function Header() {
  const [panel, setPanel] = useState("");
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const location = useLocation();
  useEffect(() => {
    setPanel("");
    setMobile(false);
    setSearch(false);
  }, [location.key]);
  useEffect(() => {
    const mq = matchMedia("(max-width: 768px)");
    const reset = () => {
      setPanel("");
      setMobile(false);
    };
    mq.addEventListener("change", reset);
    return () => mq.removeEventListener("change", reset);
  }, []);
  useEffect(() => {
    if (!panel || mobile) return;
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setPanel("");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        ref.current
          ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
          ?.focus();
        setPanel("");
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [panel, mobile]);
  const group = groups.find((g) => g.name === panel);
  const returnTo = useRef("");
  useLayoutEffect(() => {
    if (!mobile) return;
    if (panel)
      ref.current?.querySelector<HTMLButtonElement>(".back-btn")?.focus();
    else if (returnTo.current) {
      const trigger = [
        ...ref.current!.querySelectorAll<HTMLButtonElement>(
          ".mobile-links button",
        ),
      ].find((b) => b.textContent === returnTo.current);
      trigger?.focus();
      returnTo.current = "";
    }
  }, [mobile, panel]);
  return (
    <header
      ref={ref}
      className="mast"
      onBlur={(e) => {
        if (!mobile && !e.currentTarget.contains(e.relatedTarget as Node))
          setPanel("");
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="mast-inner">
        <Logo />
        <nav aria-label="Main navigation" className="desktop-nav">
          {groups.map((g) => (
            <button
              key={g.name}
              aria-expanded={panel === g.name}
              onKeyDown={(e) => {
                if (
                  panel === g.name &&
                  !e.shiftKey &&
                  (e.key === "Tab" || e.key === "ArrowDown")
                ) {
                  e.preventDefault();
                  ref.current
                    ?.querySelector<HTMLAnchorElement>(".mega a")
                    ?.focus();
                }
              }}
              onClick={() => setPanel(panel === g.name ? "" : g.name)}
            >
              {g.name}
              <Icon name="down" size={12} />
            </button>
          ))}
        </nav>
        <div className="head-end">
          <button
            className="find-btn"
            aria-label="Find a creator"
            onClick={() => {
              setPanel("");
              setSearch(true);
            }}
          >
            <Icon name="search" size={18} />
            <span>Find a creator</span>
          </button>
          <Link className="sign-link" to="/login">
            Sign in
          </Link>
          <Link
            className="btn dark head-cta"
            aria-label="Open a studio"
            to="/start"
          >
            <span className="wide-label">Open a studio</span>
            <span className="compact-label">Open studio</span>
          </Link>
          <button
            className="mobile-toggle icon-btn"
            aria-label="Open navigation"
            onClick={() => {
              setPanel("");
              setMobile(true);
            }}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
      {group && !mobile && (
        <div className="mega">
          <div className="shell mega-inner">
            <h2>{group.name}</h2>
            <nav aria-label={group.name}>
              {group.items.map(([n, u]) => (
                <Link key={u} to={u}>
                  {n}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
      {mobile && (
        <Overlay
          title={panel || "Navigation"}
          variant="mobile-sheet"
          close={() => {
            setMobile(false);
            setPanel("");
          }}
        >
          {group ? (
            <>
              <button
                className="back-btn"
                onClick={() => {
                  returnTo.current = panel;
                  setPanel("");
                }}
              >
                <Icon name="prev" size={15} /> All sections
              </button>
              <nav key={panel} className="mobile-links">
                {group.items.map(([n, u]) => (
                  <Link key={u} to={u}>
                    {n}
                  </Link>
                ))}
              </nav>
            </>
          ) : (
            <nav className="mobile-links">
              {groups.map((g) => (
                <button key={g.name} onClick={() => setPanel(g.name)}>
                  {g.name}
                  <Icon name="next" size={16} />
                </button>
              ))}
              <Link to="/login">Sign in</Link>
              <Link to="/start">Open a studio</Link>
            </nav>
          )}
        </Overlay>
      )}
      {search && <Search close={() => setSearch(false)} />}
    </header>
  );
}
const footerGroups = [
  groups[0],
  groups[1],
  {
    name: "Studioleaf",
    items: [
      ["Pricing", "/pricing"],
      ["Help desk", "/help"],
      ["Studio journal", "/journal"],
      ["Sign in", "/login"],
      ["Open a studio", "/start"],
    ],
  },
];
export function Footer() {
  const [open, setOpen] = useState("");
  return (
    <footer>
      <div className="shell">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p>A home for independent creative work.</p>
          </div>
          {footerGroups.map((g) => (
            <section
              key={g.name}
              className={open === g.name ? "foot-col expanded" : "foot-col"}
            >
              <h2>{g.name}</h2>
              <button
                aria-expanded={open === g.name}
                onClick={() => setOpen(open === g.name ? "" : g.name)}
              >
                {g.name}
                <Icon name="down" size={15} />
              </button>
              <ul>
                {g.items.map(([n, u]) => (
                  <li key={u}>
                    <Link to={u}>{n}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="foot-base">
          <span>© Studioleaf</span>
          <span>Independent studios · Local demo</span>
        </div>
      </div>
    </footer>
  );
}
export const firstCreator = creators[0];
