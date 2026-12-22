import { iconPaths } from '../data/interviewData';

export function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function Logo() {
  return (
    <>
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeWidth="5">
        <path stroke="#4786ff" d="M11 5h14M5 12h10m7 0h9M4 19h6m7 0h14" />
        <path stroke="currentColor" d="M11 31v-5h14" />
      </svg>
      <span>
        Interview<b>X</b>
      </span>
    </>
  );
}
