import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "./data/categories";
import { fetchCategoryVideos, type Order, type Video } from "./lib/youtube";
import { formatClock } from "./lib/format";
import Ticker from "./components/Ticker";
import Masthead from "./components/Masthead";
import CategoryNav from "./components/CategoryNav";
import Featured from "./components/Featured";
import VideoCard from "./components/VideoCard";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import { EmptyPanel, ErrorPanel, FeaturedSkeleton, SkeletonCard } from "./components/Panels";

export default function App() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const [order, setOrder] = useState<Order>("relevance");
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [featuredId, setFeaturedId] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const seq = useRef(0);

  const activeCat = useMemo(
    () => CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0],
    [activeId]
  );

  const load = useCallback(
    async (bypassCache = false) => {
      const cat = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
      const ticket = ++seq.current;
      setLoading(true);
      setError(null);
      try {
        const list = await fetchCategoryVideos(cat.query, order, !bypassCache);
        if (seq.current !== ticket) return;
        setVideos(list);
        setFeaturedId(list[0]?.id ?? null);
        setUpdatedAt(new Date());
      } catch (e) {
        if (seq.current !== ticket) return;
        setError(e instanceof Error ? e.message : "Errore sconosciuto durante la chiamata API.");
      } finally {
        if (seq.current === ticket) setLoading(false);
      }
    },
    [activeId, order]
  );

  useEffect(() => {
    void load();
  }, [load]);

  const scrollToPlayer = () => {
    document.getElementById("player")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCategory = (id: string) => {
    if (id === activeId) {
      scrollToPlayer();
      return;
    }
    setActiveId(id);
    requestAnimationFrame(scrollToPlayer);
  };

  const handleSelect = (v: Video) => {
    setFeaturedId(v.id);
    scrollToPlayer();
  };

  const featured = videos.find((v) => v.id === featuredId) ?? videos[0] ?? null;
  const queue = useMemo(
    () => (featured ? videos.filter((v) => v.id !== featured.id) : []),
    [videos, featured]
  );

  const tickerItems = useMemo(
    () => [
      "Highlights e clip in tempo reale",
      ...CATEGORIES.map((c) => c.label.toUpperCase()),
      "Aggiornato in diretta da YouTube",
      "8 discipline · un solo fischio d'inizio",
    ],
    []
  );

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip font-body text-chalk">
      {/* strati ambientali */}
      <div aria-hidden="true" className="pitch-lines pointer-events-none fixed inset-0 opacity-40" />
      <div aria-hidden="true" className="noise-layer pointer-events-none fixed inset-0 z-[1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(216,243,74,0.07),transparent_70%)]"
      />

      <div className="relative z-10">
        <Ticker items={tickerItems} />
        <Masthead
          categoryLabel={activeCat.label}
          videoCount={videos.length}
          categoryCount={CATEGORIES.length}
        />
        <CategoryNav
          activeId={activeId}
          onSelect={handleCategory}
          order={order}
          onOrder={setOrder}
          onRefresh={() => void load(true)}
          loading={loading}
        />

        <main>
          {/* sezione in onda */}
          <div id="player" className="scroll-mt-[68px]">
            {loading ? (
              <FeaturedSkeleton />
            ) : error ? (
              <section className="border-b border-line bg-pitch-900/50">
                <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
                  <ErrorPanel message={error} onRetry={() => void load(true)} />
                </div>
              </section>
            ) : featured ? (
              <Featured
                video={featured}
                queue={queue}
                categoryName={activeCat.label}
                onSelect={handleSelect}
              />
            ) : (
              <section className="border-b border-line bg-pitch-900/50">
                <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
                  <EmptyPanel />
                </div>
              </section>
            )}
          </div>

          {/* griglia del reparto */}
          <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
                  /// Reparto video
                </p>
                <h2 className="mt-2.5 font-display text-5xl uppercase leading-[0.92] sm:text-6xl lg:text-7xl">
                  {activeCat.label}
                </h2>
                <p className="mt-3.5 max-w-md text-sm leading-relaxed text-chalk-dim">
                  {activeCat.tagline} —{" "}
                  {order === "date" ? "ordinati dal fischio più recente." : "i più rilevanti del momento."}
                </p>
              </Reveal>

              <Reveal delay={120} className="text-left sm:text-right">
                <div className="font-display text-6xl leading-none text-lime tabular-nums sm:text-7xl">
                  {loading ? "–" : String(videos.length).padStart(2, "0")}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim">
                  Video in campo
                  {updatedAt && !loading && <span> · agg. {formatClock(updatedAt)}</span>}
                </div>
              </Reveal>
            </div>

            <div className="mt-9">
              {loading ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              ) : error ? (
                <p className="border border-line bg-pitch-900/60 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-dim">
                  /// Griglia non disponibile finché il reparto non torna in gioco
                </p>
              ) : videos.length === 0 ? (
                <EmptyPanel />
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                  {videos.map((v, i) => (
                    <VideoCard
                      key={`${activeId}-${order}-${v.id}`}
                      video={v}
                      index={i}
                      active={featured?.id === v.id}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer onSelect={handleCategory} />
      </div>
    </div>
  );
}
