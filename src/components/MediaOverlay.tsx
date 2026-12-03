"use client";

import { useEffect, useRef } from "react";
import type { Media } from "@/lib/entries";

// Large images, one after another, starting at the one that was clicked.
export function MediaOverlay({ media, start, title, onClose }: { media: Media[]; start: number; title: string; onClose: () => void }) {
    const box = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = box.current?.querySelector<HTMLElement>(`[data-n="${start}"]`);
        el?.scrollIntoView({ block: "start" });
        const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.documentElement.style.overflow = "hidden";
        window.addEventListener("keydown", key);
        return () => {
            document.documentElement.style.overflow = "";
            window.removeEventListener("keydown", key);
        };
    }, [start, onClose]);

    return (
        <div ref={box} className="fixed inset-0 z-[100] overflow-y-auto bg-white px-[var(--outer-x)]">
            <div className="sticky top-0 z-10 flex justify-between bg-white py-[calc(var(--outer-y)*0.6)]">
                <span>{title}</span>
                <button onClick={onClose} className="hover:underline">Close</button>
            </div>
            <ol>
                {media.map((m, i) => (
                    <li key={m.src} data-n={i} className="mb-[var(--outer-y)] grid grid-cols-1 gap-x-[var(--gap)] lg:grid-cols-12">
                        <div className="text-small lg:col-span-3">
                            <span className="tabular-nums">{i + 1}</span>
                            {m.caption && <span className="ml-[1em]">{m.caption}</span>}
                        </div>
                        <div className="lg:col-span-9">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={m.src} alt={m.caption ?? ""} loading="lazy" className="block h-auto max-h-[88vh] w-auto max-w-full" />
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}
