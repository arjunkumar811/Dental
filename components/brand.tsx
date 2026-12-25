import { clinic } from "@/lib/clinic";

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={clinic.name + " home"}>
      <svg viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <path
          d="M23 8C13 2 3 8 6 19c2.3 8.1 6.4 20 10.2 20 3.1 0 2.3-12.8 6.8-12.8S26.7 39 29.8 39c3.8 0 7.9-11.9 10.2-20 3-11-7-17-17-11Z"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinejoin="round"
        />
        <path
          d="M16 6.5c1.8 5.9 6 9 12 9.4"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinecap="round"
        />
      </svg>
      <span>
        {clinic.wordmark}
        <small>{clinic.descriptor}</small>
      </span>
    </a>
  );
}
