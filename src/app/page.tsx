"use client";

import { INITIAL_LOGS, ProjectLog } from "@/lib/data";
import Link from "next/link";
import { clsx } from "clsx";
import { useMemo, useState } from "react";
import { IntroOverlay } from "@/components/IntroOverlay";

type Category = "ALL" | "COMPETITION" | "BUILT" | "RESEARCH";

// Derived from existing data; no new field needed until a RESEARCH log exists.
function categoryOf(log: ProjectLog): Exclude<Category, "ALL"> {
  if (log.status === "COMPILED") return "BUILT";
  if (log.phase.toLowerCase().startsWith("competition")) return "COMPETITION";
  return "RESEARCH";
}

const STATUS_COLOR: Record<ProjectLog["status"], string> = {
  RUNTIME_ERROR: "text-red-600",
  COMPILED: "text-green-600",
  WARNING: "text-yellow-600",
  UNREACHABLE: "text-purple-600",
  NULL: "text-gray-400",
};

const previewOf = (log: ProjectLog) => log.finalImage ?? log.images?.[0];

export default function Home() {
  const [filter, setFilter] = useState<Category>("ALL");
  const [hovered, setHovered] = useState<ProjectLog | null>(null);

  const counts = useMemo(() => {
    const c: Record<Category, number> = { ALL: INITIAL_LOGS.length, COMPETITION: 0, BUILT: 0, RESEARCH: 0 };
    INITIAL_LOGS.forEach((l) => c[categoryOf(l)]++);
    return c;
  }, []);

  const rows = filter === "ALL" ? INITIAL_LOGS : INITIAL_LOGS.filter((l) => categoryOf(l) === filter);
  const active = hovered ?? rows[0] ?? null;
  const src = active ? previewOf(active) : undefined;

  return (
    <main className="min-h-screen w-full px-4 pt-8 pb-24 font-mono text-xs uppercase tracking-tight sm:text-sm">
      <IntroOverlay />

      {/* Filter bar */}
      <div className="mb-6 flex flex-wrap gap-1">
        {(["ALL", "COMPETITION", "BUILT", "RESEARCH"] as Category[]).map((c) => (
          <button
            key={c}
            onClick={() => { setFilter(c); setHovered(null); }}
            className={clsx(
              "px-2 py-1 transition-none",
              filter === c ? "bg-black text-white" : "text-zinc-500 hover:text-black"
            )}
          >
            <span className={clsx(filter === c && "opacity-0")}>[</span>
            {c} <span className={filter === c ? "text-white/50" : "text-zinc-400"}>{counts[c]}</span>
            <span className={clsx(filter === c && "opacity-0")}>]</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
        {/* List */}
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[600px] sm:min-w-0">
            <div className="mb-2 grid grid-cols-[1fr_2fr_1fr_1fr] border-b border-black text-black/50 sm:grid-cols-[1fr_3fr_1fr_1fr_1fr]">
              <div className="pb-2 pl-2">ID</div>
              <div className="pb-2">PROJECT NAME</div>
              <div className="hidden pb-2 sm:block">PHASE</div>
              <div className="pb-2 text-right">DATE</div>
              <div className="pb-2 pr-2 text-right">STATUS</div>
            </div>

            <div className="flex flex-col" onMouseLeave={() => setHovered(null)}>
              {rows.map((log) => (
                <Link
                  key={log.id}
                  href={`/logs/${log.id}`}
                  onMouseEnter={() => setHovered(log)}
                  onFocus={() => setHovered(log)}
                  className={clsx(
                    "group grid grid-cols-[1fr_2fr_1fr_1fr] border-b border-black/10 py-3 text-black transition-none hover:bg-[#00FF00] hover:text-black sm:grid-cols-[1fr_3fr_1fr_1fr_1fr]",
                    hovered?.id === log.id && "bg-[#00FF00]"
                  )}
                >
                  <div className="pl-2 group-hover:underline">{log.id}</div>
                  <div className="truncate pr-2 font-bold">{log.title}</div>
                  <div className="hidden text-black/50 group-hover:text-black/70 sm:block">{log.phase}</div>
                  <div className="text-right tabular-nums">{log.date}</div>
                  <div className={clsx("pr-2 text-right font-bold group-hover:text-black", STATUS_COLOR[log.status])}>
                    {log.status}
                  </div>
                </Link>
              ))}
              {rows.length === 0 && (
                <div className="border-b border-black/10 py-3 pl-2 normal-case italic text-zinc-400">
                  &gt; NO_RECORDS. Nothing in this category yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview buffer (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 border border-black bg-white">
            <div className="flex justify-between border-b border-black px-2 py-1 text-[10px] text-zinc-500">
              <span>PREVIEW_BUFFER</span>
              <span>{active ? `${active.id} / ${active.size}` : "EMPTY"}</span>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt={active?.title ?? ""} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-zinc-400">NO_SIGNAL</div>
              )}
            </div>
            {active && (
              <div className="flex justify-between border-t border-black px-2 py-1 text-[10px]">
                <span className="truncate pr-2">{active.title}</span>
                <span className={clsx("font-bold", STATUS_COLOR[active.status])}>{active.status}</span>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="mt-8 flex justify-between border-t border-black/20 pt-4 text-black/40">
        <div>TOTAL RECORDS: {INITIAL_LOGS.length}</div>
        <div>FILTER: {filter} / {rows.length}</div>
      </div>
    </main>
  );
}
