import { assetRoot } from "./paths";
import { RollLabel } from "./shared";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { creators, features, photo } from "./data";
import { disciplines, products, menus } from "./catalog";
import { StoreBadges } from "./StoreBadges";
import { StudioReel } from "./StudioReel";
import { Missing } from "./pages";

function Portrait({ i, className = "" }: { i: number; className?: string }) {
  const c = creators[i];
  return (
    <img className={className} src={photo(c)} alt={c.alt} loading="lazy" />
  );
}
function Action({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="ed-action">
      <RollLabel>{children}</RollLabel>
    </Link>
  );
}
export function EndCard() {
  return (
    <section className="ed-end">
      <Portrait i={3} />
      <div>
        <img src={assetRoot + "brand/patreon-logomark.svg"} alt="" />
        <h2>Your world to create</h2>
        <Link className="ed-pill solid" to="/create">
          <RollLabel>Get started</RollLabel>
        </Link>
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
        <StoreBadges />
      </div>
    </section>
  );
}
function FanChat() {
  return (
    <div className="chat-scene">
      <div className="chat-sheet">
        <small>Studio conversation</small>
        <h3>The listening room</h3>
        <hr />
        <b>Room Tone</b>
        <p>
          Headphones on. What’s the first sound you notice in the new field
          tape?
        </p>
        <span>Lea</span>
        <p>That little click before the train comes in.</p>
        <b>Room Tone</b>
        <p>That was the recorder switch! I left it in.</p>
      </div>
    </div>
  );
}
function Earnings() {
  return (
    <div className="earn-scene">
      <div className="earn-sheet">
        <small>Studio overview · Example</small>
        <h3>Monthly earnings</h3>
        <strong>$1,284</strong>
        <div className="bar-chart" aria-hidden="true">
          {[26, 35, 28, 48, 37, 59, 70, 63, 82, 92, 86, 100].map((h, i) => (
            <i key={i} style={{ height: h + "%" }} />
          ))}
        </div>
        <div className="chart-label">
          <span>January</span>
          <span>December</span>
        </div>
      </div>
    </div>
  );
}
function CreatorCollage() {
  const track = useRef<HTMLDivElement>(null);
  const tiles = [
    { i: 1 },
    { i: 0 },
    { i: 2 },
    { i: 3 },
    { i: 4 },
    { i: 2, image: "blue-campaign", name: "Music", to: "/creators/music" },
    {
      i: 0,
      image: "red-campaign",
      name: "Newsletters",
      to: "/product/newsletter",
    },
  ];
  function shift(direction: number) {
    const el = track.current;
    if (el)
      el.scrollBy({
        left: direction * el.clientWidth * 0.72,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <section className="fandom" id="fandom">
      <h2>
        <span>Creativity</span>
        <span>powered</span>
        <span>by fandom</span>
      </h2>
      <div className="collage" ref={track}>
        {tiles.map(({ i, image, name, to }, n) => (
          <Link
            key={n}
            className={"tile tile-" + n}
            to={to ?? "/studio/" + creators[i].id}
          >
            {image ? (
              <img src={assetRoot + "media/" + image + ".webp"} alt="" loading="lazy" />
            ) : (
              <Portrait i={i} />
            )}
            <span>{name ?? creators[i].name} ↗</span>
          </Link>
        ))}
      </div>
      <div className="collage-step">
        <button
          aria-label="Previous creator portraits"
          onClick={() => shift(-1)}
        >
          ←
        </button>
        <button aria-label="Next creator portraits" onClick={() => shift(1)}>
          →
        </button>
      </div>
      <p>
        Build a community around your creative work. Give your biggest fans a
        place to connect, see the process, and support your next release.
      </p>
    </section>
  );
}
export function EditorialHome() {
  return (
    <div className="editorial">
      <StudioReel />
      <CreatorCollage />
      <section className="ed-quote">
        <Portrait i={2} />
        <div>
          <blockquote>
            “I looped four drops from a metal awning, pitched the last one down,
            and played one chord over the whole thing.”
          </blockquote>
          <Link to="/studio/osei-north/posts/0">Osei North</Link>
        </div>
      </section>
      <div className="blue-field">
        <section className="creative">
          <div className="creative-art">
            {[0, 2, 4, 3].map((i) => (
              <Link to={"/studio/" + creators[i].id + "/posts/0"} key={i}>
                <Portrait i={i} />
                <strong>{creators[i].posts[0].title}</strong>
                <small>{creators[i].name}</small>
              </Link>
            ))}
          </div>
          <div className="ed-text">
            <h2>
              Complete
              <br />
              creative
              <br />
              control
            </h2>
            <p>
              Release a record, publish a letter, or show the first cut. Give
              every part of your practice a place of its own.
            </p>
            <Action to="/product/create">Create on your terms</Action>
          </div>
        </section>
        <section className="ed-feature fan-block">
          <div className="ed-text">
            <h2>
              Creators. Fans.
              <br />
              Nothing in
              <br />
              between.
            </h2>
            <p>
              Pick up the conversation where the episode ends. Bring people
              together through studio chats, comments, and letters.
            </p>
            <Action to="/product/online-community">Build real community</Action>
          </div>
          <FanChat />
        </section>
        <section className="business">
          <h2>
            Turning passions into
            <br />
            businesses
          </h2>
          <div className="ed-feature">
            <Earnings />
            <div className="ed-text">
              <h3>More ways to earn</h3>
              <p>
                Offer a monthly membership or gather a series of works into a
                digital edition.
              </p>
              <Action to="/product/digital-products">Set up shop</Action>
            </div>
            <div className="ed-text">
              <h3>Unlock growth</h3>
              <p>
                See which releases bring people back, then plan the next one
                around them.
              </p>
            </div>
          </div>
        </section>
      </div>
      <EndCard />
    </div>
  );
}

function FeatureHero({
  title,
  i,
  anchor,
}: {
  title: string;
  i: number;
  anchor: string;
}) {
  return (
    <section className="feature-cover">
      <Portrait i={i} />
      <h1>{title}</h1>
      <a
        className="campaign-down"
        aria-label="Scroll down to next section"
        href={"#" + anchor}
      >
        ↓
      </a>
    </section>
  );
}
function Examples({ start }: { start: number }) {
  const [n, set] = useState(start);
  const c = creators[n];
  return (
    <section className="examples" id="examples">
      <div>
        <small>Inside the studios</small>
        <h2>Meet the creators.</h2>
        <div className="example-switch">
          <button
            aria-label="Previous creator"
            onClick={() => set((n + 4) % 5)}
          >
            ←
          </button>
          <button aria-label="Next creator" onClick={() => set((n + 1) % 5)}>
            →
          </button>
        </div>
      </div>
      <Link key={c.id} to={"/studio/" + c.id}>
        <Portrait i={n} />
        <strong>{c.name} ↗</strong>
        <p>{c.tag}</p>
      </Link>
    </section>
  );
}
export function DetailPage({ kind }: { kind: "category" | "product" }) {
  const { slug } = useParams();
  const d = disciplines.find((x) => x.slug === slug),
    p = products.find((x) => x.slug === slug);
  if ((kind === "category" && !d) || (kind === "product" && !p))
    return <Missing />;
  const f = features.find((x) => x.slug === p?.feature);
  const i =
    d?.creator ??
    Math.max(
      0,
      creators.findIndex((c) => c.id === f?.example),
    );
  const c = creators[i];
  const title =
    d?.title ??
    (p?.slug === "manage-business" ? "Keep your studio running" : f!.title);
  const column = menus
    .flatMap((m) => m.columns)
    .find((x) => x.url === (d ? "/creators/" + slug : "/product/" + slug));
  const sections = (column?.links || []).filter(
    (x) => x[1].includes("#") && !x[1].includes("#meet-other-"),
  );
  const parts = sections.length
    ? sections.map((x) => x[0])
    : (d?.parts ?? p!.parts);
  const target = (n: number) =>
    sections[n]?.[1].split("#")[1] || "part-" + (n + 1);
  const descriptions = d
    ? [c.tag, c.posts[0].text, c.tiers[0].benefit]
    : [f!.text, ...f!.parts.map((x) => x[1])];
  return (
    <div className="editorial">
      <FeatureHero
        title={d ? "Patreon for " + d.label : title}
        i={i}
        anchor={target(0)}
      />
      <div className="benefits">
        {parts.map((t, n) => (
          <section id={target(n)} key={t}>
            <small>{d?.label ?? p?.label}</small>
            <h2>{t}</h2>
            <p>{descriptions[n] ?? c.tag}</p>
            <Action
              to={"/studio/" + c.id + (n === 2 ? "/membership" : "/posts")}
            >
              {n === 2 ? "Explore a membership" : "Visit the studio"}
            </Action>
          </section>
        ))}
      </div>
      <div
        id={
          column?.links
            ?.find((x) => x[1].includes("#meet-other-"))?.[1]
            .split("#")[1]
        }
      >
        <Examples start={i} />
      </div>
      <EndCard />
    </div>
  );
}
const explorer = [
  [
    "Earn from your work",
    "Choose the cadence and benefits of your membership.",
    "paid-membership",
  ],
  [
    "Create your own space",
    "Share work in progress, polished releases, and the story between them.",
    "create",
  ],
  [
    "Build a community",
    "Open a discussion alongside the work that inspired it.",
    "online-community",
  ],
  ["Expand your reach", "Give new readers a public starting point.", "grow"],
  [
    "Sell digital editions",
    "Organize prints, field notes, or short films into a collection.",
    "digital-products",
  ],
];
export function PricePage() {
  const [index, set] = useState(0);
  return (
    <div className="editorial">
      <FeatureHero title="Start your Patreon for free" i={1} anchor="fees" />
      <span id="powerful-core-features" />
      <section className="fee-block" id="fees">
        <h2>Powering community, media, and discovery</h2>
        <div>
          <small>Illustrative platform plan</small>
          <strong>10%</strong>
          <p>
            This sample plan illustrates a platform fee on paid memberships and
            digital sales. All transactions in Studioleaf are local previews.
          </p>
          <Action to="/create">Start for free</Action>
        </div>
      </section>
      <section className="price-basics">
        {[
          [
            "earning-made-easy",
            "Earning made easy",
            "Offer memberships and individual digital releases.",
          ],
          [
            "paid-membership",
            "Paid membership",
            "Set a monthly price and tell fans what each tier includes.",
          ],
          [
            "commerce",
            "Commerce",
            "Give individual releases a dedicated home.",
          ],
          [
            "payments-powered-by-patreon",
            "Payments powered by Patreon",
            "This frontend demonstrates pricing and membership selection locally.",
          ],
        ].map(([id, title, body]) => (
          <article key={id} id={id}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <section className="price-explorer" id="memberships">
        <h2 id="explorer">Explore the features.</h2>
        <div>
          {explorer.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              <small>0{i + 1}</small>
              {name}
            </button>
          ))}
        </div>
        <article key={index}>
          <Portrait i={index} />
          <section>
            <h3>{explorer[index][0]}</h3>
            <p>{explorer[index][1]}</p>
            <Action to={"/product/" + explorer[index][2]}>
              Explore feature
            </Action>
          </section>
        </article>
      </section>
      <EndCard />
    </div>
  );
}
