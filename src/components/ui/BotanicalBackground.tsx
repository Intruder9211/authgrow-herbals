import React from "react";

interface BotanicalBackgroundProps {
  variant?: "light" | "dark";
  position?: "top-right" | "bottom-left" | "both";
}

export function BotanicalBackground({
  variant = "light",
  position = "top-right",
}: BotanicalBackgroundProps) {
  const isDark = variant === "dark";

  const strokePrimary = isDark
    ? "rgba(232, 185, 79, 0.26)"
    : "rgba(18, 61, 43, 0.18)";
  const strokeSecondary = isDark
    ? "rgba(168, 195, 169, 0.24)"
    : "rgba(54, 148, 93, 0.22)";
  const leafFillPrimary = isDark
    ? "rgba(168, 195, 169, 0.08)"
    : "rgba(54, 148, 93, 0.085)";
  const leafFillGold = isDark
    ? "rgba(232, 185, 79, 0.08)"
    : "rgba(217, 174, 85, 0.09)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {(position === "top-right" || position === "both") && (
        <svg
          className="absolute -top-4 -right-4 h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] opacity-90"
          viewBox="0 0 420 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Dashed botanical framing arc */}
          <circle
            cx="320"
            cy="100"
            r="148"
            stroke={strokePrimary}
            strokeWidth="1.25"
            strokeDasharray="5 7"
          />
          {/* Graceful main stem */}
          <path
            d="M385 18C310 90 245 180 205 335"
            stroke={strokePrimary}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Top-left large leaf + vein */}
          <path
            d="M300 105C232 72 162 96 134 156C198 180 264 158 300 105Z"
            fill={leafFillPrimary}
            stroke={strokeSecondary}
            strokeWidth="1.75"
          />
          <path
            d="M294 108C242 124 192 138 142 154"
            stroke={strokeSecondary}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Right golden-tinted leaf + vein */}
          <path
            d="M262 166C332 150 384 186 394 246C330 250 284 214 262 166Z"
            fill={leafFillGold}
            stroke={strokePrimary}
            strokeWidth="1.75"
          />
          <path
            d="M268 170C312 192 350 216 388 242"
            stroke={strokePrimary}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Lower-left leaf + vein */}
          <path
            d="M230 238C164 214 108 242 86 300C148 316 202 288 230 238Z"
            fill={leafFillPrimary}
            stroke={strokeSecondary}
            strokeWidth="1.75"
          />
          <path
            d="M224 242C176 260 132 278 92 296"
            stroke={strokeSecondary}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Small upper bud leaf */}
          <path
            d="M342 62C348 22 378 6 404 10C400 40 374 62 342 62Z"
            fill={leafFillPrimary}
            stroke={strokeSecondary}
            strokeWidth="1.5"
          />
        </svg>
      )}

      {(position === "bottom-left" || position === "both") && (
        <svg
          className="absolute -bottom-6 -left-6 h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] opacity-90"
          viewBox="0 0 380 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="86"
            cy="294"
            r="128"
            stroke={strokePrimary}
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          {/* Main rising stem */}
          <path
            d="M32 362C102 276 156 196 192 72"
            stroke={strokePrimary}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Rightward leaf */}
          <path
            d="M114 252C178 268 228 234 246 178C188 168 138 200 114 252Z"
            fill={leafFillPrimary}
            stroke={strokeSecondary}
            strokeWidth="1.75"
          />
          <path
            d="M120 248C164 226 202 204 240 182"
            stroke={strokeSecondary}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Leftward golden-tinted leaf */}
          <path
            d="M148 176C90 156 44 182 28 234C82 244 126 218 148 176Z"
            fill={leafFillGold}
            stroke={strokePrimary}
            strokeWidth="1.75"
          />
          <path
            d="M144 178C104 196 68 214 34 230"
            stroke={strokePrimary}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Upper crown leaf */}
          <path
            d="M174 114C198 68 242 54 276 66C254 106 214 124 174 114Z"
            fill={leafFillPrimary}
            stroke={strokeSecondary}
            strokeWidth="1.6"
          />
        </svg>
      )}
    </div>
  );
}
