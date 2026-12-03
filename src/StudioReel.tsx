import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { creators, photo, categoryOf } from "./data";
import { Icon, Kicker } from "./shared";

const visits = ["osei-north", "mira-vale", "june-park"].map(
  id => creators.find(creator => creator.id === id)!
);
const motionQuery = "(prefers-reduced-motion: reduce)";

export function StudioReel() {
  const [index, setIndex] = useState(0);
  const [intent, setIntent] = useState(() => !matchMedia(motionQuery).matches);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);
  const creator = visits[index];
  const poster = creator.image === "osei" ? "/media/osei-night.webp" : photo(creator);

  function select(next: number) {
    setIndex((next + visits.length) % visits.length);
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
    return () => { current = false };
  }, [index, intent, visible, failed]);

  return (
    <section className="reel" ref={section} aria-label="Featured studios">
      <div key={creator.id} className={'reel-image reel-' + creator.image}>
        <img src={poster} alt="" fetchPriority="high" width="1600" height="900" />
        {!failed && <video
          ref={ref} muted playsInline preload={intent ? "auto" : "none"} poster={poster}
          src={'/media/' + creator.image + '-studio.mp4'}
          aria-hidden="true" tabIndex={-1}
          onTimeUpdate={e => {
            const video = e.currentTarget;
            if (video.duration > 0) setProgress(video.currentTime / video.duration);
          }}
          onEnded={() => { if (intent) select(index + 1) }}
          onError={() => { setFailed(true); setIntent(false) }}
        />}
      </div>
      <div className="shell reel-inner">
        <div className="reel-copy">
          <Kicker><span className="rule" /> Creator memberships</Kicker>
          <h1>For the love<br /><em>of the work.</em></h1>
          <p>Go inside independent studios. Meet the people making the work, and support what comes next.</p>
          <div className="action-row">
            <Link className="btn green" to="/discover">Explore studios</Link>
            <Link className="btn reel-secondary" to="/start">Open a studio</Link>
          </div>
        </div>
        <div className="reel-dock">
          <Link className="reel-credit" aria-label={'Visit ' + creator.name + '’s studio'} to={'/studio/' + creator.id}>
            <img src={photo(creator)} alt="" width="48" height="48" />
            <span><small>{categoryOf(creator).singular}</small><strong>{creator.name}</strong></span>
          </Link>
          <div className="reel-player" aria-label="Spotlight playback">
            <span className="reel-count" aria-label={'Studio ' + (index + 1) + ' of ' + visits.length}>0{index + 1} / 0{visits.length}</span>
            <button aria-label="Previous featured studio" onClick={() => select(index - 1)}><Icon name="prev" size={16} /></button>
            {!failed && <button aria-label={intent ? "Pause studio reel" : "Play studio reel"} onClick={() => setIntent(!intent)}><Icon name={intent ? "pause" : "play"} size={16} /></button>}
            <button aria-label="Next featured studio" onClick={() => select(index + 1)}><Icon name="next" size={16} /></button>
          </div>
        </div>
      </div>
      <div className="reel-timeline" aria-hidden="true">{visits.map((v,i) => <span key={v.id}><i style={{transform: 'scaleX(' + (i === index ? progress : i < index ? 1 : 0) + ')'}} /></span>)}</div>
    </section>
  );
}

