import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { tierPrice } from "./Chrome";
import { Card, Icon, Kicker, Overlay } from "./shared";
import {
  categories,
  categoryOf,
  creators,
  faqs,
  features,
  findCreators,
  photo,
  type Creator,
} from "./data";

function Filters({
  active,
  choose,
}: {
  active: string;
  choose: (v: string) => void;
}) {
  return (
    <div className="filters" aria-label="Filter studios by discipline">
      {[{ slug: "all", name: "All studios" }, ...categories].map((c) => (
        <button
          key={c.slug}
          aria-pressed={active === c.slug}
          onClick={() => choose(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
export function Discover() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const cat = slug || params.get("category") || "all";
  const q = params.get("q") || "";
  const category = categories.find((c) => c.slug === cat);
  const results = findCreators(q, cat);
  function change(key: string, v: string) {
    const copy = new URLSearchParams(params);
    if (v && v !== "all") copy.set(key, v);
    else copy.delete(key);
    setParams(copy, { replace: key === "q", preventScrollReset: true });
  }
  if (slug && !category) return <Missing />;
  return (
    <div className="shell page-space">
      <Kicker>{slug ? "Studio category" : "The directory"}</Kicker>
      <h1>{category ? category.name : "The studio directory"}</h1>
      <p className="lede">
        {category?.intro ||
          "Explore five independent studios, from the print room to the sound desk."}
      </p>
      <div className="search-field directory-input">
        <Icon name="search" />
        <input
          aria-label="Search the directory"
          value={q}
          onChange={(e) => change("q", e.target.value)}
          placeholder="Search studios or disciplines"
        />
        {q && (
          <button aria-label="Clear search" onClick={() => change("q", "")}>
            <Icon name="close" size={16} />
          </button>
        )}
      </div>
      {!slug ? (
        <Filters active={cat} choose={(v) => change("category", v)} />
      ) : (
        <Link className="underlink" to="/discover">
          All disciplines
        </Link>
      )}
      <p className="result-count" aria-live="polite">
        {results.length} {results.length === 1 ? "studio" : "studios"}
        {q ? " matching “" + q + "”" : ""}
      </p>
      {results.length ? (
        <div className="cards">
          {results.map((c) => (
            <Card c={c} key={c.id} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No studios found</h2>
          <p>Try another name, material, or creative discipline.</p>
          <Link className="btn outline" to="/discover">
            Show all studios
          </Link>
        </div>
      )}
      {slug && (
        <div className="category-invite">
          <h3>Make work in this discipline?</h3>
          <Link className="underlink" to={"/start?category=" + slug}>
            Open your studio
          </Link>
        </div>
      )}
    </div>
  );
}
function readSaved<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem("studioleaf:" + key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem("studioleaf:" + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const base = (c: Creator) => "/studio/" + c.id;
function Previews({ c }: { c: Creator }) {
  return (
    <div className="post-grid">
      {c.posts.map((p, i) => (
        <Link className="post-card" key={p.title} to={base(c) + "/posts/" + i}>
          <img className="preview-photo" src={photo(c)} alt="" loading="lazy" />
          <Kicker>{p.type}</Kicker>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <span className="post-status">
            <Icon name={p.member ? "lock" : "book"} size={15} />
            {p.member ? "Member preview" : "Read public note"}
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Studio() {
  const { id, tab = "home", postId } = useParams();
  const c = creators.find((x) => x.id === id);
  const [tier, setTier] = useState(() => readSaved("tier-" + id, ""));
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState("");
  const [profileDialog, setProfileDialog] = useState("");
  const [collection, setCollection] = useState(false);
  useEffect(() => {
    setTier(readSaved("tier-" + id, ""));
    setNotice("");
    setConfirm("");
    setCollection(false);
    setProfileDialog("");
  }, [id]);
  if (
    !c ||
    !["home", "posts", "collections", "chats", "membership"].includes(tab)
  )
    return <Missing />;
  const path = base(c);
  const tabs = ["home", "posts", "collections", "chats", "membership"];
  const post =
    postId !== undefined && /^\d+$/.test(postId)
      ? c.posts[Number(postId)]
      : undefined;
  if (postId !== undefined && !post) return <Missing />;
  const choose = (name: string) => {
    setTier(name);
    const persisted = save("tier-" + id, name);
    setNotice(
      (name ? "Demo membership activated." : "Demo membership ended.") +
        (persisted ? "" : " Available for this session only."),
    );
    setConfirm("");
  };
  return (
    <>
      <section className="profile-top">
        <img className="profile-cover" src={photo(c)} alt={c.alt} />
        <div className="shell">
          <img className="profile-avatar" src={photo(c)} alt="" />
          <h1>{c.name}</h1>
          <button
            className="profile-intro"
            onClick={() => setProfileDialog("About " + c.name)}
          >
            {c.tag} <span>More</span>
          </button>
          <div className="profile-actions">
            <Link className="ed-pill solid" to={path + "/membership"}>
              {tier ? "Your membership" : "Become a member"}
            </Link>
            <button
              className="ed-pill"
              onClick={() => setProfileDialog("Gift membership")}
            >
              Gift membership
            </button>
            <button
              className="ed-pill"
              aria-label="Member options"
              aria-expanded={profileDialog === "Member options"}
              onClick={() => setProfileDialog("Member options")}
            >
              •••
            </button>
          </div>
        </div>
      </section>
      {profileDialog && (
        <Overlay title={profileDialog} close={() => setProfileDialog("")}>
          <div className="dialog-content profile-options">
            {profileDialog === "Member options" ? (
              <>
                {[
                  "About " + c.name,
                  "Join for free",
                  "Share",
                  "Gift membership",
                  "Your membership",
                  "Block this creator",
                  "Report this creator",
                ].map((label) => (
                  <button key={label} onClick={() => setProfileDialog(label)}>
                    {label} <span>→</span>
                  </button>
                ))}
              </>
            ) : profileDialog.startsWith("About ") ? (
              <p>{c.bio}</p>
            ) : profileDialog === "Share" ? (
              <>
                <p>Share this studio page.</p>
                <label>
                  Studio link
                  <input
                    readOnly
                    onFocus={(e) => e.currentTarget.select()}
                    value={new URL(import.meta.env.BASE_URL + path.slice(1), window.location.origin).href}
                  />
                </label>
              </>
            ) : profileDialog === "Your membership" ? (
              <>
                <p>{tier || "You haven’t selected a local membership."}</p>
                <Link
                  className="btn light"
                  to={path + "/membership"}
                  onClick={() => setProfileDialog("")}
                >
                  View memberships
                </Link>
              </>
            ) : profileDialog === "Join for free" ? (
              <>
                <p>Follow public notes from {c.name} in this browser.</p>
                <button
                  className="btn light"
                  onClick={() => {
                    save("follow-" + c.id, true);
                    setProfileDialog("Following " + c.name);
                  }}
                >
                  Follow this studio
                </button>
              </>
            ) : profileDialog.startsWith("Following ") ? (
              <>
                <p>This studio is saved to your local follows.</p>
                <button
                  className="underlink"
                  onClick={() => {
                    save("follow-" + c.id, false);
                    setProfileDialog("");
                  }}
                >
                  Unfollow
                </button>
              </>
            ) : profileDialog === "Gift membership" ? (
              <>
                <p>
                  Preview the benefits a gift membership could include. Gifting
                  and checkout are demo-only.
                </p>
                <Link
                  className="btn light"
                  to={path + "/membership"}
                  onClick={() => setProfileDialog("")}
                >
                  Browse gift tiers
                </Link>
              </>
            ) : (
              <>
                <p>
                  {profileDialog === "Report this creator"
                    ? "Reports are handled by Patreon’s support team. This demonstration sends no report."
                    : "Blocking requires a live account. You can leave this creator’s page or return to the studio."}
                </p>
                <Link
                  className="underlink"
                  to={
                    profileDialog === "Report this creator"
                      ? "/help"
                      : "/explore"
                  }
                  onClick={() => setProfileDialog("")}
                >
                  {profileDialog === "Report this creator"
                    ? "Visit help"
                    : "Back to Explore"}
                </Link>
              </>
            )}
          </div>
        </Overlay>
      )}
      <div className="shell profile-body">
        <nav className="tabs" aria-label="Studio pages">
          {tabs.map((t) => (
            <Link
              key={t}
              aria-current={t === tab ? "page" : undefined}
              to={path + (t === "home" ? "" : "/" + t)}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </Link>
          ))}
        </nav>
        {tab === "home" && (
          <>
            <Kicker>At the worktable</Kicker>
            <h2>Inside the studio</h2>
            <p className="studio-bio">{c.bio}</p>
            <h2>Latest from {c.name}</h2>
            <Previews c={c} />
          </>
        )}
        {tab === "posts" &&
          (!post ? (
            <>
              <Kicker>Studio archive</Kicker>
              <h2>Posts</h2>
              <Previews c={c} />
            </>
          ) : (
            <article className="reading">
              <Link className="underlink" to={path + "/posts"}>
                All posts
              </Link>
              <Kicker>{post.type}</Kicker>
              <h2>{post.title}</h2>
              <p>{post.text}</p>
              {post.member && !tier ? (
                <div className="callout">
                  <Icon name="lock" />
                  <strong>Member preview</strong>
                  <Link className="underlink" to={path + "/membership"}>
                    See studio tiers
                  </Link>
                </div>
              ) : (
                <p>
                  {post.member
                    ? post.fullText
                    : "From the notebook of " + c.name + "."}
                </p>
              )}
            </article>
          ))}
        {tab === "collections" && (
          <>
            <Kicker>On the shelf</Kicker>
            <h2>Collections</h2>
            <button
              className="collection-row"
              aria-expanded={collection}
              onClick={() => setCollection(!collection)}
            >
              <span>
                <strong>{c.name}’s studio notebook</strong>
                <small>Two notes from the worktable</small>
              </span>
              <Icon name={collection ? "down" : "plus"} />
            </button>
            {collection && <Previews c={c} />}
          </>
        )}
        {tab === "chats" && (
          <>
            <Kicker>Community</Kicker>
            <h2>Studio conversation</h2>
            <div className="callout stack">
              <strong>What would you like a closer look at?</strong>
              <p>
                {tier
                  ? "Member discussion preview · The next notebook will revisit one reader question."
                  : "A members’ thread for questions about the next studio session."}
              </p>
              {!tier && (
                <Link className="underlink" to={path + "/membership"}>
                  Explore memberships
                </Link>
              )}
            </div>
          </>
        )}
        {tab === "membership" && (
          <>
            <Kicker>Local membership demo</Kicker>
            <h2>Choose your place in the studio</h2>
            <p className="lede">
              Preview a tier on this device. Prices are illustrative, including
              currency conversions.
            </p>
            <p role="status">{notice}</p>
            <div className="tier-grid">
              {c.tiers.map((t) => (
                <article key={t.name}>
                  <h3>{t.name}</h3>
                  <div className="price">
                    {tierPrice(t.price)}
                    <small> / month</small>
                  </div>
                  <p>{t.benefit}</p>
                  <button
                    className="btn green"
                    onClick={() => setConfirm(t.name)}
                    disabled={tier === t.name}
                  >
                    {tier === t.name
                      ? "Current demo tier"
                      : "Preview " + t.name}
                  </button>
                </article>
              ))}
            </div>
            {tier && (
              <button className="text-button leave" onClick={() => choose("")}>
                Leave demo membership
              </button>
            )}
          </>
        )}
      </div>
      {confirm && (
        <Overlay title="Demo membership" close={() => setConfirm("")}>
          <div className="dialog-content">
            <Kicker>{c.name}</Kicker>
            <h2>{confirm}</h2>
            <p>
              This local preview unlocks member notes for this studio in your
              browser. No charge or account is created.
            </p>
            <button className="btn green" onClick={() => choose(confirm)}>
              Activate demo tier
            </button>
          </div>
        </Overlay>
      )}
    </>
  );
}
export function Feature() {
  const { slug } = useParams();
  const f = features.find((x) => x.slug === slug);
  if (!f) return <Missing />;
  const c = creators.find((x) => x.id === f.example)!;
  return (
    <>
      <section className="shell feature-hero">
        <div>
          <Kicker>Creator tools / {f.name}</Kicker>
          <h1>{f.title}</h1>
          <p className="lede">{f.text}</p>
          <Link className="btn green" to="/start">
            Open a studio
          </Link>
        </div>
        <img src={photo(c)} alt={c.alt} width="820" height="640" />
      </section>
      <section className="feature-band">
        <div className="shell tool-grid">
          {f.parts.map(([n, t]) => (
            <article key={n}>
              <h3>{n}</h3>
              <p>{t}</p>
            </article>
          ))}
          <article>
            <h3>See a studio example</h3>
            <p>{c.tag}</p>
            <Link className="underlink" to={base(c)}>
              {c.name}
            </Link>
          </article>
        </div>
      </section>
      <section className="shell related">
        <Kicker>Explore more tools</Kicker>
        <div className="filters">
          {features
            .filter((x) => x !== f)
            .map((x) => (
              <Link to={"/features/" + x.slug} key={x.slug}>
                {x.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
export function Help() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState(
    location.hash === "#opening-a-studio" ? "Opening a studio" : "All topics",
  );
  const topics = ["All topics", ...new Set(faqs.map((f) => f[0]))];
  const rows = faqs.filter(
    (f) =>
      (topic === "All topics" || topic === f[0]) &&
      f.join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  useEffect(() => {
    if (location.hash === "#opening-a-studio") setTopic("Opening a studio");
  }, []);
  return (
    <div className="shell page-space">
      <Kicker>Resources</Kicker>
      <h1>Let’s get you help</h1>
      <p className="lede">
        Find an answer about visiting, joining, or opening a studio.
      </p>
      <label className="search-field directory-input">
        <Icon name="search" />
        <input
          aria-label="Search help"
          placeholder="Search help articles"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </label>
      <div className="filters">
        {topics.map((t) => (
          <button
            key={t}
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="faq" id="opening-a-studio">
        {rows.map(([t, n, a]) => (
          <details key={n}>
            <summary>{n}</summary>
            <Kicker>{t}</Kicker>
            <p>{a}</p>
          </details>
        ))}
        {!rows.length && (
          <p role="status">
            No matching articles. Try “studio” or choose another topic.
          </p>
        )}
      </div>
    </div>
  );
}
export function Journal() {
  return (
    <div className="shell page-space">
      <Kicker>Field notes</Kicker>
      <h1>The studio journal</h1>
      <p className="lede">
        A selection of public notes, written from the worktable.
      </p>
      <div className="journal-list">
        {creators.map((c) => (
          <Link to={base(c) + "/posts/0"} key={c.id}>
            <img src={photo(c)} alt={c.alt} />
            <div>
              <Kicker>
                {c.posts[0].type} / {c.name}
              </Kicker>
              <h2>{c.posts[0].title}</h2>
              <p>{c.posts[0].text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
type Draft = { name: string; discipline: string };
export function Start() {
  const [params] = useSearchParams();
  const [initial] = useState(() => readSaved<Draft | null>("draft", null));
  const [name, setName] = useState(initial?.name || "");
  const [discipline, setDiscipline] = useState(
    initial?.discipline || params.get("category") || "art",
  );
  const [done, setDone] = useState(!!initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(true);
  return (
    <div className="shell demo-layout">
      <aside>
        <Kicker>Creator workspace / Local demo</Kicker>
        <h1>{done ? "Your studio draft." : "Open your studio."}</h1>
        <p className="lede">
          Try a working name and choose the kind of work you make. This draft
          stays in your browser.
        </p>
      </aside>
      {done ? (
        <section className="form-card">
          <Kicker>{saved ? "Saved on this device" : "Session preview"}</Kicker>
          <h2>{name}</h2>
          <p>{categories.find((c) => c.slug === discipline)?.name} studio</p>
          <p>
            Your studio introduction is ready to edit. Browse an example to see
            how posts and tiers fit together.
          </p>
          <div className="action-row">
            <button className="btn green" onClick={() => setDone(false)}>
              Edit draft
            </button>
            <Link
              className="underlink"
              to={base(
                creators.find((c) => c.category === discipline) || creators[0],
              )}
            >
              View example studio
            </Link>
          </div>
        </section>
      ) : (
        <form
          className="form-card"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) {
              setError("Enter a working name for your studio.");
              return;
            }
            setError("");
            setName(name.trim());
            setSaved(save("draft", { name: name.trim(), discipline }));
            setDone(true);
          }}
        >
          <h2>Create a local draft</h2>
          <label>
            Studio name
            <input
              required
              maxLength={64}
              aria-invalid={!!error}
              aria-describedby={error ? "name-error" : undefined}
              value={name}
              autoComplete="off"
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              placeholder="Your working name"
            />
          </label>
          {error && (
            <p className="error" id="name-error" role="alert">
              {error}
            </p>
          )}
          <label>
            Creative discipline
            <select
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <button className="btn green">Preview studio draft</button>
        </form>
      )}
    </div>
  );
}
export function Login() {
  const [on, setOn] = useState(() => readSaved("visitor", false));
  return (
    <div className="shell demo-layout">
      <aside>
        <Kicker>Visitor access / Local demo</Kicker>
        <h1>{on ? "Welcome back." : "Step inside."}</h1>
        <p className="lede">
          Explore Studioleaf as a demo visitor. Your visit stays on this device.
        </p>
      </aside>
      <section className="form-card">
        <Icon name="leaf" size={32} />
        <h2>{on ? "Demo visitor" : "Sign in to the demo"}</h2>
        <p>
          {on
            ? "Your local visitor session is active. Find a studio or return to your draft."
            : "Use the sample visitor profile. No email, password, or payment information is needed."}
        </p>
        {on ? (
          <>
            <Link className="btn green" to="/discover">
              Find a studio
            </Link>
            <button
              className="text-button"
              onClick={() => {
                save("visitor", false);
                setOn(false);
              }}
            >
              End demo session
            </button>
          </>
        ) : (
          <button
            className="btn green"
            onClick={() => {
              save("visitor", true);
              setOn(true);
            }}
          >
            Continue as demo visitor
          </button>
        )}
      </section>
    </div>
  );
}
export function Missing() {
  return (
    <section className="shell page-space">
      <Kicker>Page unavailable</Kicker>
      <h1>This page hasn’t taken root.</h1>
      <Link className="btn green" to="/discover">
        Explore the studios
      </Link>
    </section>
  );
}
