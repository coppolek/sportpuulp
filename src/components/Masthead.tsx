import { useEffect, useState } from "react";
import { formatClock } from "../lib/format";

function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums text-lime">{formatClock(now)}</span>;
}

export function Brand() {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center bg-lime font-display text-2xl text-pitch-950 shadow-[4px_4px_0_rgba(216,243,74,0.25)] transition-transform duration-200 [transform:skewX(-8deg)] group-hover:[transform:skewX(-8deg)_translateY(-2px)]">
        <span className="[transform:skewX(8deg)]">A</span>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[22px] uppercase tracking-wide">
          Arena <span className="text-lime">Sport</span>
        </span>
        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.32em] text-chalk-dim">
          Video portale sportivo
        </span>
      </span>
    </a>
  );
}

interface MastheadProps {
  categoryLabel: string;
  videoCount: number;
  categoryCount: number;
}

export default function Masthead({ categoryLabel, videoCount, categoryCount }: MastheadProps) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      {/* parola fantasma di sfondo */}
      <span
        aria-hidden="true"
        className="ghost-word pointer-events-none absolute -right-6 -bottom-8 font-display text-[26vw] leading-[0.78] uppercase sm:text-[19vw]"
      >
        Sport
      </span>

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-8 pb-14 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Brand />
          <p className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim md:flex">
            <span className="inline-block h-1.5 w-1.5 bg-lime" />
            Dati · YouTube Data API v3
          </p>
        </div>

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:mt-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
              /// Palinsesto video sportivo
            </p>
            <h1 className="mt-4 font-display text-5xl uppercase leading-[0.92] sm:text-7xl lg:text-[84px]">
              Ogni disciplina.
              <br />
              Un solo <span className="text-lime">campo.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-chalk-dim">
              Highlights, clip e momenti decisivi pescati in diretta da YouTube, schierati per
              categoria. Scegli il tuo reparto, premi play: al resto pensa il cronometro.
            </p>
          </div>

          {/* tabellone segnapunti */}
          <div className="w-full max-w-sm border border-line bg-pitch-900/80 lg:w-[320px]">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-blaze">
                <span className="relative flex h-2 w-2">
                  <span className="ping-ring absolute inline-flex h-full w-full bg-blaze" />
                  <span className="live-dot relative inline-flex h-2 w-2 bg-blaze" />
                </span>
                In onda
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
                <LiveClock />
              </span>
            </div>
            <dl className="space-y-2.5 px-4 py-4 font-mono text-[11px] uppercase tracking-[0.14em]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-chalk-dim">Reparto</dt>
                <dd className="text-right font-bold text-lime">{categoryLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-chalk-dim">Video in campo</dt>
                <dd className="font-bold text-chalk tabular-nums">
                  {videoCount > 0 ? videoCount : "—"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-chalk-dim">Categorie</dt>
                <dd className="font-bold text-chalk tabular-nums">{categoryCount}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-chalk-dim">Stato</dt>
                <dd className="font-bold text-gold">Pronti al via</dd>
              </div>
            </dl>
            <div className="stripes h-2.5" />
          </div>
        </div>
      </div>
    </header>
  );
}
