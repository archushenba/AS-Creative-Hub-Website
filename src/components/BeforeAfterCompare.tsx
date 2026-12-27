import { useState } from 'react';

interface BeforeAfterCompareProps {
  beforeUrl: string;
  afterUrl: string;
  alt: string;
}

export function BeforeAfterCompare({ beforeUrl, afterUrl, alt }: BeforeAfterCompareProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-emerald-void">
      <img
        src={afterUrl}
        alt={`${alt} — after`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeUrl}
          alt={`${alt} — before`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.85)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan bg-[#030d0c]/92 text-xs font-bold text-cyan">
          ⇄
        </span>
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded bg-[#030d0c]/80 px-2.5 py-1 text-xs font-medium text-pearl">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded bg-[#030d0c]/80 px-2.5 py-1 text-xs font-medium text-cyan">
        After
      </span>

      <label htmlFor="before-after-slider" className="sr-only">
        Drag to compare before and after images
      </label>
      <input
        id="before-after-slider"
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
