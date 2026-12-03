import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { StudioReel } from "./StudioReel";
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
function CreatorCTA() {
  return (
    <section className="closing">
      <div className="shell closing-inner">
        <div>
          <Kicker>For creators</Kicker>
          <h2>Open your own studio.</h2>
          <p>Start with a name, a discipline, and something to share.</p>
        </div>
        <Link className="btn light" to="/start">
          Open a studio
        </Link>
      </div>
    </section>
  );
}
export function Home() {
  const [cat, setCat] = useState("all");
  const picks = [creators[1], creators[2], creators[0]];
  return (
    <>
      <StudioReel />
      <section className="directory-section shell">
        <div className="section-title">
          <div>
            <Kicker>The directory</Kicker>
            <h2>Explore the studios</h2>
          </div>
          <Link className="underlink" to="/discover">
            View all studios
          </Link>
        </div>
        <Filters active={cat} choose={setCat} />
        <div className="cards">
          {(cat === "all" ? picks : findCreators("", cat)).map((c) => (
            <Card key={c.id} c={c} />
          ))}
        </div>
      </section>
      <section className="journal-band">
        <div className="shell journal-grid">
          <img
            src={photo(creators[3])}
            alt={creators[3].alt}
            width="850"
            height="620"
            loading="lazy"
          />
          <div>
            <Kicker>From the studio journal</Kicker>
            <h2>
              Waiting for
              <br />
              <em>the last bus.</em>
            </h2>
            <p>
              Filmmaker June Park on the forty minutes that changed the opening
              scene of her short film.
            </p>
            <Link className="underlink" to="/studio/june-park/posts/0">
              Read June’s location diary
            </Link>
          </div>
        </div>
      </section>
      <section className="shell tools-section">
        <Kicker>For the people making it</Kicker>
        <h2>A studio of your own</h2>
        <div className="tool-grid">
          {[
            [
              "pen",
              "Publish your process",
              "Give your sketches, recordings, and rough cuts a home.",
              "publishing",
            ],
            [
              "people",
              "Gather your community",
              "Make space for members to follow the next experiment.",
              "community",
            ],
            [
              "book",
              "Build a membership",
              "Offer your readers a closer look at the work.",
              "memberships",
            ],
          ].map(([icon, n, t, s]) => (
            <Link key={s} to={"/features/" + s}>
              <Icon name={icon} size={28} />
              <h3>{n}</h3>
              <p>{t}</p>
            </Link>
          ))}
        </div>
      </section>
      <CreatorCTA />
    </>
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
  const [collection, setCollection] = useState(false);
  useEffect(() => {
    setTier(readSaved("tier-" + id, ""));
    setNotice("");
    setConfirm("");
    setCollection(false);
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
      <section className="profile-head">
        <div className="shell profile-grid">
          <div>
            <Kicker>
              <Link to={"/categories/" + c.category}>{categoryOf(c).name}</Link>{" "}
              / Independent studio
            </Kicker>
            <h1>{c.name}</h1>
            <p className="lede">{c.tag}</p>
            <Link className="btn green" to={path + "/membership"}>
              {tier ? "View your membership" : "Explore memberships"}
            </Link>
          </div>
          <img src={photo(c)} alt={c.alt} width="800" height="550" />
        </div>
      </section>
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
              Preview a tier on this device. No payment details are needed.
            </p>
            <p role="status">{notice}</p>
            <div className="tier-grid">
              {c.tiers.map((t) => (
                <article key={t.name}>
                  <h3>{t.name}</h3>
                  <div className="price">
                    ${t.price}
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
export function Pricing() {
  return (
    <div className="shell page-space">
      <Kicker>Studioleaf pricing</Kicker>
      <h1>A place to start.</h1>
      <p className="lede">
        Explore a free studio draft and preview the monthly tiers a creator can
        offer. All prices on Studioleaf are illustrative.
      </p>
      <div className="tier-grid pricing">
        <article>
          <Kicker>For creators</Kicker>
          <h2>Studio draft</h2>
          <div className="price">Free</div>
          <p>
            Choose your name and discipline, then preview your page on this
            device.
          </p>
          <Link className="btn green" to="/start">
            Create a draft
          </Link>
        </article>
        <article id="memberships">
          <Kicker>For members</Kicker>
          <h2>Studio memberships</h2>
          <div className="price">
            From $3<small> / month</small>
          </div>
          <p>
            Each creator sets their own tiers. Compare the monthly price and
            included work before trying a local membership.
          </p>
          <Link className="btn outline" to="/discover">
            Compare studios
          </Link>
        </article>
      </div>
      <section className="faq">
        <h2>Pricing questions</h2>
        {[
          [
            "Will I be charged?",
            "No. Activating a tier records a local demo selection in this browser.",
          ],
          [
            "What does a tier include?",
            "Each studio lists its own benefits alongside its monthly price, including notes, workshops, and access to its archive.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </div>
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
      <h1>Studioleaf help desk</h1>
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
