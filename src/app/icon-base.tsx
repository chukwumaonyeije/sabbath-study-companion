type BookIconProps = {
  size: number;
  strokeWidth?: number;
  pageAccent?: boolean;
  rounded?: number;
};

export function BookIcon({
  size,
  strokeWidth = 14,
  pageAccent = true,
  rounded = 48,
}: BookIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bg" x1="64" y1="56" x2="448" y2="456">
          <stop offset="0" stopColor="#172036" />
          <stop offset="1" stopColor="#050816" />
        </linearGradient>
        <linearGradient id="gold" x1="122" y1="110" x2="380" y2="392">
          <stop offset="0" stopColor="#FCD34D" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <rect x="32" y="32" width="448" height="448" rx={rounded} fill="url(#bg)" />

      <path
        d="M256 134C225 112 178 100 128 100C111 100 96 114 96 132V344C96 362 110 376 128 376C177 376 223 388 256 412V134Z"
        fill="#FFF8E1"
        opacity="0.96"
      />
      <path
        d="M256 134C287 112 334 100 384 100C401 100 416 114 416 132V344C416 362 402 376 384 376C335 376 289 388 256 412V134Z"
        fill="#FFF3C4"
        opacity="0.92"
      />

      <path
        d="M256 138C224 116 177 104 128 104C113 104 100 117 100 132V344C100 359 113 372 128 372C177 372 223 384 256 408C289 384 335 372 384 372C399 372 412 359 412 344V132C412 117 399 104 384 104C335 104 288 116 256 138Z"
        stroke="url(#gold)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M256 138V408"
        stroke="url(#gold)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M144 164C177 164 211 171 236 186"
        stroke="#D97706"
        strokeWidth={10}
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M144 216C178 216 210 223 236 238"
        stroke="#D97706"
        strokeWidth={10}
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M368 164C335 164 301 171 276 186"
        stroke="#D97706"
        strokeWidth={10}
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M368 216C334 216 302 223 276 238"
        stroke="#D97706"
        strokeWidth={10}
        strokeLinecap="round"
        opacity="0.62"
      />

      {pageAccent ? (
        <path
          d="M124 370C173 370 220 382 256 406C292 382 339 370 388 370"
          stroke="#FBBF24"
          strokeWidth={8}
          strokeLinecap="round"
          opacity="0.75"
        />
      ) : null}
    </svg>
  );
}
