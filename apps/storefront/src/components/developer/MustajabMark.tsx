import type { SVGProps } from "react";

/**
 * The "m" emblem from the official Mustajab Solutions logo
 * (Mustajab Solutions/Logo/Mustajab-Solutions-Logo.svg): the same glyph drawn
 * twice, slate everywhere except the lower right leg, which is the light-blue
 * slice, separated by a thin diagonal cut. Paths and colours are taken from the
 * logo file unchanged; only the viewBox is cropped to the emblem.
 */
const M_PATH =
  "M 36.441406 39.144531 L 36.441406 25.878906 L 38.515625 25.878906 L 38.527344 28.84375 L 38.363281 28.84375 C 38.546875 28.125 38.832031 27.53125 39.222656 27.058594 C 39.613281 26.589844 40.074219 26.234375 40.601562 25.996094 C 41.125 25.761719 41.671875 25.640625 42.242188 25.640625 C 43.207031 25.640625 43.988281 25.9375 44.585938 26.53125 C 45.183594 27.125 45.570312 27.902344 45.742188 28.867188 L 45.457031 28.867188 C 45.617188 28.203125 45.90625 27.628906 46.324219 27.148438 C 46.742188 26.664062 47.25 26.292969 47.847656 26.03125 C 48.445312 25.773438 49.097656 25.640625 49.800781 25.640625 C 50.566406 25.640625 51.269531 25.808594 51.902344 26.140625 C 52.535156 26.472656 53.039062 26.972656 53.414062 27.648438 C 53.789062 28.320312 53.976562 29.167969 53.976562 30.199219 L 53.976562 39.144531 L 51.839844 39.144531 L 51.839844 30.257812 C 51.839844 29.300781 51.574219 28.617188 51.035156 28.203125 C 50.496094 27.792969 49.871094 27.585938 49.160156 27.585938 C 48.566406 27.585938 48.054688 27.710938 47.625 27.960938 C 47.191406 28.210938 46.859375 28.550781 46.628906 28.988281 C 46.394531 29.421875 46.277344 29.921875 46.277344 30.480469 L 46.277344 39.144531 L 44.140625 39.144531 L 44.140625 30.042969 C 44.140625 29.308594 43.894531 28.714844 43.40625 28.261719 C 42.914062 27.8125 42.292969 27.585938 41.542969 27.585938 C 41.027344 27.585938 40.542969 27.707031 40.089844 27.949219 C 39.632812 28.191406 39.269531 28.546875 38.992188 29.023438 C 38.714844 29.496094 38.578125 30.085938 38.578125 30.789062 L 38.578125 39.144531 Z";

export const MUSTAJAB_COLORS = {
  slate: "#565d6c",
  steel: "#6f7f94",
  sky: "#8aa0b8",
} as const;

export function MustajabMark({ idPrefix = "ms-mark", ...props }: SVGProps<SVGSVGElement> & { idPrefix?: string }) {
  const body = `${idPrefix}-body`;
  const slice = `${idPrefix}-slice`;
  return (
    <svg viewBox="35.6 24.8 19.2 15.2" aria-hidden focusable="false" {...props}>
      <defs>
        {/* Everything except the lower right leg. */}
        <clipPath id={body}>
          <path
            clipRule="evenodd"
            d="M 33.97 44.84 L 55.16 44.84 L 55.16 20.16 L 33.97 20.16 Z M 51.605 39.262 L 51.605 34.418 L 54.215 32.664 L 54.215 39.262 Z"
          />
        </clipPath>
        {/* The light-blue slice below the diagonal cut. */}
        <clipPath id={slice}>
          <path d="M 51.605 39.262 L 54.215 39.262 L 54.215 33.34 L 51.605 35.094 Z" />
        </clipPath>
      </defs>
      <path d={M_PATH} fill={MUSTAJAB_COLORS.slate} clipPath={`url(#${body})`} />
      <g className="ms-slice">
        <path d={M_PATH} fill={MUSTAJAB_COLORS.sky} clipPath={`url(#${slice})`} />
      </g>
    </svg>
  );
}
