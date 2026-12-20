import { Typography } from "../Typography";

export const Logo = () => (
  <div className="inline-flex shrink-0 items-center gap-3">
    <svg
      width="39"
      height="24"
      viewBox="0 0 39 24"
      className="shrink-0 text-primary"
      fill="currentColor"
      aria-hidden="true"
    >
      <g transform="translate(10 0) skewX(-22)">
        <rect x="0" width="8" height="24" />
        <rect x="12" width="8" height="24" />
        <rect x="24" width="8" height="24" />
      </g>
    </svg>

    <Typography variant="brand">
      Комплект
    </Typography>
  </div>
);