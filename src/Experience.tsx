import { StoreBadges } from "./StoreBadges";
import { useState } from "react";
import { Link, Navigate, useLocation, useSearchParams } from "react-router-dom";
import { creators, photo, findCreators } from "./data";
import { Icon, Logo, Card } from "./shared";
import { Login, Start, Missing } from "./pages";

export function Rail() {
  return (
    <aside className="app-rail">
      <Logo />
      <nav>
        <Link to="/explore">
          <Icon name="grid" /> Explore
        </Link>
        <Link to="/journal">
          <Icon name="book" /> Studio journal
        </Link>
        <Link to="/create">
          <Icon name="plus" /> Create a studio
        </Link>
        <Link to="/login">
          <Icon name="people" /> Account
        </Link>
      </nav>
    </aside>
  );
}
export function OldSearch() {
  const [params] = useSearchParams();
  return (
    <Navigate
      replace
      to={
        "/explore/search?" +
        new URLSearchParams({ query: params.get("q") || "" })
      }
    />
  );
}
export function Results() {
  const [params, set] = useSearchParams();
  const q = params.get("query") || "",
    post = params.get("type") === "post",
    filter = params.get("filter") || "all";
  const [open, setOpen] = useState(false);
  function change(key: string, v: string) {
    const next = new URLSearchParams(params);
    if (v) next.set(key, v);
    else next.delete(key);
    set(next, { replace: key === "query" });
  }
  const list = findCreators(q);
  const posts = creators
    .flatMap((c) => c.posts.map((p, i) => ({ p, c, i })))
    .filter(
      ({ c, p }) =>
        (c.name + " " + p.title + " " + p.text + " " + p.type)
          .toLowerCase()
          .includes(q.trim().toLowerCase()) &&
        (filter === "all" || (filter === "members" ? !!p.member : !p.member)),
    );
  const has = post ? posts.length : list.length;
  return (
    <div className="results-screen">
      <Link to="/explore">← Back to Explore</Link>
      <h1>Search</h1>
      <label className="result-input">
        <Icon name="search" />
        <input
          aria-label="Search creators or topics"
          placeholder="Search creators or topics"
          value={q}
          onChange={(e) => change("query", e.target.value)}
        />
      </label>
      <div className="result-tabs">
        {["Creators", "Posts"].map((v, i) => (
          <button
            key={v}
            aria-pressed={post === !!i}
            onClick={() => change("type", i ? "post" : "")}
          >
            {v}
          </button>
        ))}
      </div>
      {post && (
        <div className="results-filter">
          <button aria-expanded={open} onClick={() => setOpen(!open)}>
            Filter {filter !== "all" ? "· " + filter : ""} ↓
          </button>
          {open && (
            <select
              aria-label="Post access"
              value={filter}
              onChange={(e) => change("filter", e.target.value)}
            >
              <option value="all">All posts</option>
              <option value="public">Public posts</option>
              <option value="members">Member previews</option>
            </select>
          )}
        </div>
      )}
      {!has ? (
        <div className="empty">
          <h2>No results found</h2>
          <p>Try another creator name or search term.</p>
          <button className="underlink" onClick={() => set({})}>
            Clear search and filters
          </button>
        </div>
      ) : post ? (
        <div className="result-posts">
          {posts.map(({ c, p, i }) => (
            <Link key={c.id + i} to={"/studio/" + c.id + "/posts/" + i}>
              <img src={photo(c)} alt="" />
              <div>
                <small>
                  {c.name} · {p.type}
                </small>
                <h3>{p.title}</h3>
                <p>{p.member ? "Member preview" : "Public post"}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="cards">
          {list.map((c) => (
            <Card c={c} key={c.id} />
          ))}
        </div>
      )}
    </div>
  );
}
const slides = [
  ["Recurring income", "Memberships", 2],
  ["Digital editions", "Collections", 0],
  ["A direct line to fans", "Studio letters", 1],
] as const;
export function Account({ login = false }: { login?: boolean }) {
  const [n, set] = useState(0),
    [method, setMethod] = useState(""),
    [sample, setSample] = useState(false);
  return (
    <div className="account-screen">
      <div className="account-left">
        <Logo />
        {method ? (
          <>
            <button className="account-back" onClick={() => setMethod("")}>
              ← Back
            </button>
            {login ? <Login /> : <Start />}
          </>
        ) : (
          <section className="entry-form">
            <h1>{login ? "Log in or sign up" : "Start creating on Patreon"}</h1>
            <p className="demo-caption">Local demo · Try a sample account</p>
            {["Google", "Apple", "Facebook"].map((name, i) => (
              <button
                className="provider"
                key={name}
                onClick={() => setMethod(name)}
              >
                <b aria-hidden="true">{["G", "●", "f"][i]}</b>Continue with{" "}
                {name}
              </button>
            ))}
            <div className="divider">
              <span>or</span>
            </div>
            <label>
              Email
              <input
                type="text"
                aria-label="Sample email"
                readOnly
                value={sample ? "creator@example.test" : ""}
                placeholder="Use the sample email below"
              />
            </label>
            <button className="sample-email" onClick={() => setSample(true)}>
              Use sample email
            </button>
            <button
              className="continue"
              disabled={!sample}
              onClick={() => setMethod("Email")}
            >
              Continue
            </button>
            <small>
              Provider buttons open a sample profile on this device.
            </small>
          </section>
        )}
        <div className="account-links">
          <Link to="/help">Need help signing in?</Link>
          <Link to={login ? "/create" : "/login"}>
            {login ? "Start creating" : "Join as a fan"}
          </Link>
        </div>
      </div>
      <aside className="account-slide">
        <div key={n}>
          <img
            src={photo(creators[slides[n][2]])}
            alt={creators[slides[n][2]].alt}
          />
          <small>{slides[n][1]}</small>
          <h2>{slides[n][0]}</h2>
        </div>
        <nav aria-label="Account preview slides">
          {slides.map(([t], i) => (
            <button
              aria-label={t}
              aria-pressed={n === i}
              key={t}
              onClick={() => set(i)}
            />
          ))}
        </nav>
      </aside>
    </div>
  );
}
const guides: Record<
  string,
  { title: string; intro: string; links: [string, string, string][] }
> = {
  "/about": {
    title: "A home for independent work.",
    intro:
      "Patreon brings five creative studios together in one public directory. Follow the decisions behind a finished piece.",
    links: [
      [
        "Meet the studios",
        "Visit the print room, the edit suite, and the sound desk.",
        "/explore",
      ],
      ["From the worktable", "Read notes from each studio.", "/journal"],
    ],
  },
  "/brand": {
    title: "The Patreon identity.",
    intro:
      "The fluid Patreon symbol sits alongside the wordmark. Editorial photography, spare typography, and the creators’ own work give each page its character.",
    links: [
      ["See it in use", "Explore the creator stories.", "/"],
      ["About Patreon", "Read about the project.", "/about"],
    ],
  },
  "/mobile": {
    title: "Your studios, on the go.",
    intro:
      "Visit Patreon from a phone browser. Search for a studio, read a post, or revisit a membership preview from the same device.",
    links: [
      ["Explore on mobile", "Open the studio directory.", "/explore"],
      [
        "Find a creator",
        "Search the five featured studios.",
        "/explore/search",
      ],
    ],
  },
  "/apps": {
    title: "Inside the studio toolkit.",
    intro:
      "See how notes, media, and membership collections fit together in a working creator page.",
    links: [
      ["Studio publishing", "Explore the publishing tools.", "/product/create"],
      [
        "Studio letters",
        "Keep readers close between releases.",
        "/product/newsletter",
      ],
    ],
  },
  "/updates": {
    title: "Product updates.",
    intro: "Explore the current Patreon release.",
    links: [
      [
        "Moving studio portraits",
        "Three new short films open the homepage carousel.",
        "/",
      ],
      [
        "Creator and post search",
        "Search notes or browse studios by discipline.",
        "/explore/search",
      ],
      [
        "A closer look at memberships",
        "Preview local member benefits from each studio.",
        "/studio/mira-vale/membership",
      ],
    ],
  },
  "/policy/cookies": {
    title: "Cookie policy.",
    intro:
      "Patreon stores your draft, visitor session, demo memberships, locale, and privacy choice in your browser. This build includes no analytics tracker. You can reopen Privacy settings in the footer or clear saved data in your browser.",
    links: [
      ["Local demo access", "Manage your sample visitor session.", "/login"],
    ],
  },
  "/policy/accessibility": {
    title: "Accessibility.",
    intro:
      "Use Tab to move between links and buttons. Escape dismisses a menu or dialog. The hero has a pause button and respects your device’s reduced-motion setting.",
    links: [
      [
        "Browse creator studios",
        "Use text search or discipline filters.",
        "/explore",
      ],
    ],
  },
};
export function Guide() {
  const { pathname } = useLocation();
  const item =
    guides[pathname] ??
    (pathname === "/collection/700928"
      ? guides["/updates"]
      : pathname === "/collection/1489797"
        ? {
            title: "Resources to get started",
            intro: "Open a studio and share your first piece of work.",
            links: guides["/apps"].links,
          }
        : pathname === "/collection/1334102"
          ? {
              title: "Grow your membership",
              intro:
                "Help listeners and readers find their place in your community.",
              links: guides["/about"].links,
            }
          : undefined);
  if (!item) return <Missing />;
  return (
    <section className="guide shell page-space">
      <h1>{item.title}</h1>
      <p className="lede">{item.intro}</p>
      {pathname === "/mobile" && (
        <div id="download-app">
          <StoreBadges />
        </div>
      )}
      {item.links.map(([t, d, u], i) => (
        <Link
          id={
            pathname === "/apps"
              ? i === 0
                ? "featured-integrations"
                : "full-app-directory"
              : undefined
          }
          key={t}
          to={u}
        >
          <h2>{t} ↗</h2>
          <p>{d}</p>
        </Link>
      ))}
    </section>
  );
}
export const guidePaths = Object.keys(guides);
