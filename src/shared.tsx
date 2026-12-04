import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { photo, categoryOf, type Creator } from "./data";
export function RollLabel({ children }: { children: string }) {
  return (
    <span className="roll-label">
      <span>{children}</span>
    </span>
  );
}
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
    <Link className="logo patreon-logo" aria-label="Patreon home" to="/">
      <span className="brand-word" aria-hidden="true" />
      <span className="brand-mark" aria-hidden="true" />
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
