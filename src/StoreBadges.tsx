export function StoreBadges() {
  return (
    <div className="store-badges">
      <a
        href="https://play.google.com/store/apps/details?id=com.patreon.android"
        aria-label="Get it on Google Play"
      >
        <b aria-hidden="true">▶</b>
        <span>
          <small>GET IT ON</small>Google Play
        </span>
      </a>
      <a
        href="https://apps.apple.com/us/app/patreon/id1044456188"
        aria-label="Download on the App Store"
      >
        <b aria-hidden="true">↓</b>
        <span>
          <small>Download on the</small>App Store
        </span>
      </a>
    </div>
  );
}
