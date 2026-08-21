import { CATEGORIES } from "../data/categories";
import type { Order } from "../lib/youtube";
import { RefreshIcon } from "./icons";

interface CategoryNavProps {
  activeId: string;
  onSelect: (id: string) => void;
  order: Order;
  onOrder: (o: Order) => void;
  onRefresh: () => void;
  loading: boolean;
}

export default function CategoryNav({
  activeId,
  onSelect,
  order,
  onOrder,
  onRefresh,
  loading,
}: CategoryNavProps) {
  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-pitch-950/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6">
        <span className="mr-1 hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-chalk-dim lg:block">
          Campo //
        </span>

        {CATEGORIES.map((c) => {
          const active = c.id === activeId;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              aria-pressed={active}
              className={`shrink-0 px-5 py-2 font-display text-[15px] uppercase tracking-wide transition-all duration-200 [clip-path:polygon(9px_0,100%_0,calc(100%-9px)_100%,0_100%)] ${
                active
                  ? "bg-lime text-pitch-950"
                  : "bg-pitch-800 text-chalk-dim hover:bg-pitch-700 hover:text-chalk"
              }`}
            >
              <span className="flex items-center gap-2">
                {c.icon}
                {c.label}
              </span>
            </button>
          );
        })}

        <div className="ml-auto flex shrink-0 items-center gap-2 pl-3">
          <div className="hidden items-center border border-line font-mono text-[10px] font-bold uppercase tracking-widest sm:flex">
            <button
              onClick={() => onOrder("relevance")}
              className={`px-3 py-2 transition-colors ${
                order === "relevance"
                  ? "bg-lime text-pitch-950"
                  : "text-chalk-dim hover:text-chalk"
              }`}
            >
              Top
            </button>
            <button
              onClick={() => onOrder("date")}
              className={`px-3 py-2 transition-colors ${
                order === "date" ? "bg-lime text-pitch-950" : "text-chalk-dim hover:text-chalk"
              }`}
            >
              Recenti
            </button>
          </div>
          <button
            onClick={onRefresh}
            disabled={loading}
            title="Aggiorna i video del reparto"
            className="grid h-[34px] w-[34px] place-items-center border border-line text-chalk-dim transition-colors hover:border-lime hover:text-lime disabled:opacity-40"
          >
            <RefreshIcon className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}
