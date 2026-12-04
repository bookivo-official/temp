import { assetRoot } from "./paths";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { Icon } from "./shared";

const campaigns = [
  {
    key: "room",
    first: "Where",
    last: "podcasts grow",
    story: "Room Tone is listening for the sounds we live with",
    to: "/creators/podcasts",
    avatar: "room",
    video: true,
  },
  {
    key: "blue-campaign",
    first: "Where",
    last: "music lives",
    story: "Inside the recording studio with our independent musicians",
    to: "/creators/music",
    avatar: "blue-campaign",
    video: false,
  },
  {
    key: "red-campaign",
    first: "Where words",
    last: "find their people",
    story: "A closer look at newsletters written from the studio",
    to: "/product/newsletter",
    avatar: "red-campaign",
    video: false,
  },
  {
    key: "osei",
    first: "Where",
    last: "sound takes shape",
    story: "Osei North is turning field recordings into songs",
    to: "/studio/osei-north",
    avatar: "osei",
    video: true,
  },
  {
    key: "mira",
    first: "Where",
    last: "art takes root",
    story: "Mira Vale shares the work behind a new edition",
    to: "/studio/mira-vale",
    avatar: "mira",
    video: true,
  },
  {
    key: "june",
    first: "Where",
    last: "stories move",
    story: "June Park takes fans behind the camera",
    to: "/studio/june-park",
    avatar: "june",
    video: true,
  },
];
const motionQuery = "(prefers-reduced-motion: reduce)";

export function StudioReel() {
  const [index, setIndex] = useState(0);
  const [intent, setIntent] = useState(() => !matchMedia(motionQuery).matches);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);
  const current = campaigns[index];
  const [edge, setEdge] = useState({ side: "", y: 0 });
  const poster =
    assetRoot + "media/" + current.key + (current.video ? "-poster" : "") + ".webp";
  const touch = useRef<number | null>(null);

  function select(next: number) {
    setIndex((next + campaigns.length) % campaigns.length);
    setProgress(0);
    setFailed(false);
  }

  useEffect(() => {
    const pref = matchMedia(motionQuery);
    const applyPreference = () => setIntent(!pref.matches);
    pref.addEventListener("change", applyPreference);
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      pref.removeEventListener("change", applyPreference);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || failed) return;
    let current = true;
    if (intent && visible) {
      video.play().catch((error: DOMException) => {
        if (current && error.name !== "AbortError") setIntent(false);
      });
    } else {
      video.pause();
    }
    return () => {
      current = false;
    };
  }, [index, intent, visible, failed]);

  useEffect(() => {
    if ((current.video && !failed) || !intent || !visible) return;
    const timer = window.setTimeout(() => {
      setIndex((index + 1) % campaigns.length);
      setProgress(0);
      setFailed(false);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [index, current, failed, intent, visible]);
  return (
    <section
      className="reel campaign"
      ref={section}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (
          start !== null &&
          Math.abs(e.changedTouches[0].clientX - start) > 65
        )
          select(index + (e.changedTouches[0].clientX < start ? 1 : -1));
      }}
      aria-label="Featured studios"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect(),
          x = e.clientX - r.left;
        const side =
          x < r.width * 0.18 ? "prev" : x > r.width * 0.82 ? "next" : "";
        setEdge({
          side,
          y: Math.max(75, Math.min(r.height - 50, e.clientY - r.top)),
        });
      }}
      onPointerLeave={() => setEdge({ side: "", y: 0 })}
    >
      <div key={current.key} className={"reel-image reel-" + current.key}>
        <img
          src={poster}
          alt=""
          fetchPriority="high"
          width="1600"
          height="900"
        />
        {current.video && !failed && (
          <video
            ref={ref}
            muted
            playsInline
            preload={intent ? "auto" : "none"}
            poster={poster}
            src={assetRoot + "media/" + current.key + "-studio.mp4"}
            aria-hidden="true"
            tabIndex={-1}
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              if (video.duration > 0)
                setProgress(video.currentTime / video.duration);
            }}
            onEnded={() => {
              if (intent) select(index + 1);
            }}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="campaign-copy" key={current.key + "-copy"}>
        <h1>
          <span>{current.first}</span>
          <span>{current.last}</span>
        </h1>
        <Link className="campaign-story" to={current.to}>
          <img
            src={assetRoot + "media/" + current.avatar + ".webp"}
            width="64"
            height="64"
            alt=""
          />
          <span>
            {current.story} <b aria-hidden="true">↗</b>
          </span>
        </Link>
      </div>
      <button
        className="campaign-down"
        aria-label="Scroll down to next section"
        onClick={() =>
          document
            .getElementById("fandom")
            ?.scrollIntoView({
              behavior: matchMedia(motionQuery).matches ? "instant" : "smooth",
            })
        }
      >
        ↓
      </button>
      <div
        className={"campaign-controls edge-" + edge.side}
        style={{ "--edge-y": edge.y + "px" } as React.CSSProperties}
      >
        <button
          aria-label="Previous featured studio"
          onClick={() => select(index - 1)}
        >
          <Icon name="prev" size={18} />
        </button>
        {!failed && (
          <button
            aria-label={intent ? "Pause studio reel" : "Play studio reel"}
            onClick={() => setIntent(!intent)}
          >
            <Icon name={intent ? "pause" : "play"} size={15} />
          </button>
        )}
        <button
          aria-label="Next featured studio"
          onClick={() => select(index + 1)}
        >
          <Icon name="next" size={18} />
        </button>
      </div>
      <div className="reel-timeline" aria-hidden="true">
        {campaigns.map((v, i) => (
          <span key={v.key}>
            <i
              style={{
                transform:
                  "scaleX(" +
                  (i === index ? progress : i < index ? 1 : 0) +
                  ")",
              }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}
