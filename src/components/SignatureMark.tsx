'use client';

interface SignatureMarkProps {
  reducedMotion: boolean;
}

/**
 * Handcrafted SVG signature reading "its ankit" with stroke-draw entrance.
 * Uses normalized pathLength="1" for deterministic animation across viewports.
 */
export function SignatureMark({ reducedMotion }: SignatureMarkProps) {
  return (
    <div className="hero-signature-wrap">
      <span className="sr-only">its ankit</span>
      <svg
        viewBox="0 0 300 105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`hero-signature-svg${reducedMotion ? ' is-reduced' : ''}`}
        aria-hidden="true"
      >
        {/* "i" stem */}
        <path
          d="M24 49C23 56 22 63 24 68"
          pathLength={1}
          className="sig-stroke sig-1"
        />
        {/* "t" + "s" */}
        <path
          d="M40 24C38 42 37 59 41 67C44 71 49 67 54 58C58 50 65 46 67 50C68 53 60 56 64 62C67 66 62 71 53 69"
          pathLength={1}
          className="sig-stroke sig-2"
        />
        {/* "t" crossbar */}
        <path
          d="M31 41C38 39 46 39 53 40"
          pathLength={1}
          className="sig-stroke sig-3"
        />
        {/* "i" dot (first) */}
        <path
          d="M24.5 35.5L25.5 35.5"
          pathLength={1}
          className="sig-stroke sig-4"
        />

        {/* "a n k" base cursive stroke */}
        <path
          d="M114 48C103 44 93 52 93 61C93 69 103 70 112 60L115 47C114 55 114 64 118 67C122 67 127 50 132 49C136 48 135 61 134 67C137 59 143 49 149 49C154 49 152 62 155 67C160 66 171 38 173 22C174 17 169 18 167 30L165 68"
          pathLength={1}
          className="sig-stroke sig-5"
        />
        {/* "k" arm + leg flowing into "i t" */}
        <path
          d="M166 56C172 50 181 45 185 47C187 49 176 56 170 57C175 60 181 67 187 67C192 67 197 56 200 49C199 56 198 64 202 67C208 66 217 42 222 24C219 42 217 59 221 67C225 71 234 65 244 58"
          pathLength={1}
          className="sig-stroke sig-6"
        />
        {/* second "t" crossbar */}
        <path
          d="M209 41C219 39 230 39 242 40"
          pathLength={1}
          className="sig-stroke sig-7"
        />
        {/* second "i" dot */}
        <path
          d="M201.5 35.5L202.5 35.5"
          pathLength={1}
          className="sig-stroke sig-8"
        />
        {/* signature underline flourish */}
        <path
          d="M94 84C145 77 205 76 268 80"
          pathLength={1}
          className="sig-stroke sig-9"
        />
      </svg>
    </div>
  );
}
