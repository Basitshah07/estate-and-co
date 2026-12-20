import type { SVGProps } from "react";

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} satisfies SVGProps<SVGSVGElement>;

function FacebookIcon() {
  return (
    <svg {...base}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg {...base}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg {...base}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2.5" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg {...base}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export const socials = [
  { label: "ESTATE & CO. on Facebook (demo link)", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { label: "ESTATE & CO. on Instagram (demo link)", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "ESTATE & CO. on LinkedIn (demo link)", href: "https://www.linkedin.com/", Icon: LinkedinIcon },
  { label: "ESTATE & CO. on YouTube (demo link)", href: "https://www.youtube.com/", Icon: YoutubeIcon },
];

export function SocialIcons({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="flex gap-2" aria-label="Social media (demonstration links)">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex h-11 w-11 items-center justify-center border transition-colors ${
              dark
                ? "border-white/25 text-white hover:border-brass hover:text-brass"
                : "border-line text-ink hover:border-brass-dark hover:text-brass-dark"
            }`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
