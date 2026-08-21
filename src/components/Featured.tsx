import type { Video } from "../lib/youtube";
import { formatDate, formatDuration, formatViews } from "../lib/format";
import { CalendarIcon, ExternalIcon, EyeIcon, PlayIcon } from "./icons";

interface FeaturedProps {
  video: Video;
  queue: Video[];
  categoryName: string;
  onSelect: (v: Video) => void;
}

export default function Featured({ video, queue, categoryName, onSelect }: FeaturedProps) {
  const initial = video.channel.trim().charAt(0).toUpperCase() || "Y";

  return (
    <section className="border-b border-line bg-pitch-900/50">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em]">
            <span className="bg-lime px-2 py-1 text-pitch-950">In onda</span>
            <span className="text-chalk-dim">Reparto {categoryName}</span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim">
            {queue.length + 1} video in distinta
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
          {/* lettore + scheda */}
          <div className="min-w-0">
            <div key={video.id} className="swap-in border border-line bg-pitch-950 p-1.5">
              <div className="relative aspect-video w-full overflow-hidden bg-pitch-900">
                <iframe
                  key={video.id}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1&color=white`}
                  title={video.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            <div className="mt-5">
              <h2 className="max-w-3xl font-display text-2xl uppercase leading-tight sm:text-[32px] sm:leading-[1.05]">
                {video.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center bg-lime font-display text-base text-pitch-950 [transform:skewX(-8deg)]">
                    <span className="[transform:skewX(8deg)]">{initial}</span>
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-chalk">
                    {video.channel}
                  </span>
                </span>

                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
                  <EyeIcon /> {formatViews(video.views)} views
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-chalk-dim">
                  <CalendarIcon /> {formatDate(video.publishedAt)}
                </span>
                {video.duration && (
                  <span className="border border-lime/50 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-lime">
                    {formatDuration(video.duration)}
                  </span>
                )}
              </div>

              {video.description && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-chalk-dim line-clamp-3">
                  {video.description}
                </p>
              )}

              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-lime px-5 py-2.5 font-display text-sm uppercase tracking-wide text-lime transition-all duration-200 hover:bg-lime hover:text-pitch-950 active:translate-y-px"
              >
                <ExternalIcon className="h-4 w-4" />
                Guarda su YouTube
              </a>
            </div>
          </div>

          {/* coda successivi */}
          <aside className="hidden min-h-0 border border-line bg-pitch-950/70 lg:flex lg:flex-col">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-chalk-dim">
                /// Successivi
              </span>
              <span className="font-mono text-[10px] font-bold text-lime tabular-nums">
                {String(queue.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="max-h-[560px] flex-1 divide-y divide-line/60 overflow-y-auto">
              {queue.map((v, i) => (
                <li key={v.id}>
                  <button
                    onClick={() => onSelect(v)}
                    className="group flex w-full items-start gap-3 p-3 text-left transition-colors hover:bg-pitch-800"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-lime-deep tabular-nums group-hover:text-lime">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <span className="relative block w-24 shrink-0 overflow-hidden border border-line">
                      <img
                        src={v.thumbnail}
                        alt=""
                        loading="lazy"
                        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {v.duration && (
                        <span className="absolute bottom-1 right-1 bg-pitch-950/90 px-1 font-mono text-[9px] font-bold text-lime">
                          {formatDuration(v.duration)}
                        </span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12.5px] font-semibold leading-snug line-clamp-2 transition-colors group-hover:text-lime">
                        {v.title}
                      </span>
                      <span className="mt-1 block truncate font-mono text-[9.5px] uppercase tracking-wider text-chalk-dim">
                        {v.channel} · {formatViews(v.views)} views
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
