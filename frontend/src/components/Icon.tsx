import type { ReactNode } from "react";

const dibujos: Record<string, ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18m-12 5 2 2 4-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  heart: (
    <path d="M20.8 4.9a5.4 5.4 0 0 0-7.6 0L12 6.1l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.3 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />
  ),
  shield: (
    <>
      <path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M4 3v6a4 4 0 0 0 8 0V3M3 3h3m4 0h3m-5 10v3a5 5 0 0 0 10 0v-2" />
      <circle cx="18" cy="11" r="2.5" />
    </>
  ),
  syringe: (
    <path d="m18 2 4 4m-5-1 2 2m-5 0 3 3M3 21l3-3m8-13 5 5-9 9H5v-5l9-9Zm-4 4 3 3m-6 0 3 3" />
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.2 8.2 21 21M8.2 15.8 21 3" />
    </>
  ),
  flask: <path d="M9 3h6m-5 0v7l-6 9a1.3 1.3 0 0 0 1 2h14a1.3 1.3 0 0 0 1-2l-6-9V3M7 15h10" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.5-5.5A18 18 0 0 1 3.6 5.7 2 2 0 0 1 5.6 3h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.5 2.1L9.4 11a14 14 0 0 0 4.7 4.7l1.2-1.3a2 2 0 0 1 2.1-.5l3 .6a2 2 0 0 1 1.6 2.4Z" />
  ),
  cat: <path d="M4 13V4l5 4h6l5-4v9a8 8 0 0 1-16 0Zm5 0h.01m6 0h.01m-4 3 1 1 1-1" />,
  dog: (
    <path d="M8 6c2-1 6-1 8 0l4 3 1 6-3 1-2-4v5a4 4 0 0 1-8 0v-5l-2 4-3-1 1-6 4-3Zm2 7h.01m4 0h.01M11 16h2l-1 1Z" />
  ),
  check: <path d="m5 12 4 4L19 6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
};

export default function Icon({ name, size = 20 }: { name: string; size?: number }) {
  if (name === "paw") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
        <ellipse cx="4.5" cy="9.2" rx="2.25" ry="3" transform="rotate(-23 4.5 9.2)" />
        <ellipse cx="9.3" cy="5.5" rx="2.3" ry="3" transform="rotate(-10 9.3 5.5)" />
        <ellipse cx="14.8" cy="5.5" rx="2.3" ry="3" transform="rotate(10 14.8 5.5)" />
        <ellipse cx="19.5" cy="9.2" rx="2.25" ry="3" transform="rotate(23 19.5 9.2)" />
        <path d="M12 10.1c-2.4 0-3.2 2.1-5.6 4.1-2.6 2.2-1.5 6 1.4 6 1.6 0 2.4-1 4.2-1s2.6 1 4.2 1c2.9 0 4-3.8 1.4-6-2.4-2-3.2-4.1-5.6-4.1Z" />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {dibujos[name] ?? dibujos.heart}
    </svg>
  );
}
