export type OrganicMaskVariant =
  | "symbiote-1"
  | "symbiote-2"
  | "ink-splash"
  | "web-shard"
  | "liquid-blob";

export const ORGANIC_MASK_PATHS: Record<OrganicMaskVariant, string> = {
  "symbiote-1":
    "M0.12,0.16 C0.25,0.03 0.48,0.05 0.68,0.03 C0.87,0.01 0.98,0.19 0.95,0.42 C0.92,0.63 0.98,0.82 0.78,0.93 C0.59,1.02 0.34,0.92 0.17,0.95 C0.04,0.97 0.01,0.74 0.04,0.52 C0.07,0.34 0.03,0.25 0.12,0.16 Z",
  "symbiote-2":
    "M0.05,0.28 C0.10,0.08 0.32,0.02 0.56,0.06 C0.79,0.10 0.96,0.09 0.97,0.33 C0.98,0.57 0.87,0.86 0.66,0.95 C0.45,1.02 0.20,0.91 0.08,0.76 C-0.01,0.64 0.02,0.43 0.05,0.28 Z",
  "ink-splash":
    "M0.18,0.10 C0.36,0.01 0.62,0.04 0.82,0.15 C0.97,0.24 0.99,0.49 0.91,0.71 C0.84,0.90 0.62,0.99 0.39,0.94 C0.18,0.89 0.02,0.72 0.04,0.48 C0.06,0.29 0.06,0.17 0.18,0.10 Z",
  "web-shard":
    "M0.08,0.20 C0.22,0.04 0.50,0.02 0.74,0.08 C0.94,0.13 0.99,0.35 0.92,0.60 C0.85,0.83 0.68,0.98 0.43,0.94 C0.20,0.90 0.03,0.74 0.03,0.48 C0.03,0.34 0.02,0.27 0.08,0.20 Z",
  "liquid-blob":
    "M0.04,0.34 C0.08,0.11 0.31,0.03 0.58,0.06 C0.84,0.09 0.98,0.24 0.96,0.50 C0.94,0.76 0.77,0.96 0.51,0.95 C0.26,0.94 0.06,0.83 0.03,0.60 C0.01,0.48 0.01,0.44 0.04,0.34 Z",
};

export default function SvgMaskDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        {(Object.keys(ORGANIC_MASK_PATHS) as OrganicMaskVariant[]).map((id) => (
          <clipPath key={id} id={`mask-${id}`} clipPathUnits="objectBoundingBox">
            <path d={ORGANIC_MASK_PATHS[id]} />
          </clipPath>
        ))}
        <linearGradient id="symbiote-stroke-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(207, 238, 224, 0.75)" />
          <stop offset="50%" stopColor="rgba(20, 80, 58, 0.45)" />
          <stop offset="100%" stopColor="rgba(207, 238, 224, 0.62)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
