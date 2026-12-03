"use client";

import { useState } from "react";
import type { ProjectLog } from "@/lib/data";
import { codeOf, firstParagraph, kindOf, mediaOf, stageOf, stepRanges, yearOf } from "@/lib/entries";
import { MediaOverlay } from "@/components/MediaOverlay";

function Thumb({ n, src, onOpen }: { n: number; src: string; onOpen: () => void }) {
    return (
        <li className="relative pl-6">
            <span className="absolute left-0 top-0 text-small tabular-nums">{n}</span>
            <button onClick={onOpen} className="block w-full cursor-zoom-in" aria-label={`Image ${n}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
            </button>
        </li>
    );
}

export function ProjectEntry({ log }: { log: ProjectLog }) {
    const media = mediaOf(log);
    const [open, setOpen] = useState<number | null>(null);
    const ranges = log.chain ? stepRanges(log.chain) : [];
    const lede = log.premise ?? firstParagraph(log.description);

    const facts: [string, string | undefined][] = [
        ["Program", log.program],
        ["Floor area", log.totalArea],
        ["Scale", log.buildingScope],
        ["Credits", log.architects || log.team],
    ];

    let counter = 0;

    return (
        <article id={log.id} className="grid grid-cols-1 gap-x-[var(--gap)] pt-[var(--outer-y)] lg:grid-cols-12">
            {/* text */}
            <div className="mb-[var(--leading)] lg:col-span-3">
                <div className="lg:sticky lg:top-[var(--header-h)]">
                    <header className="relative pl-[1.5em]">
                        <span className="absolute left-0 top-[0.3em] block h-[0.6em] w-[0.6em] rounded-full bg-black" />
                        <h2>{log.title}</h2>
                        <p>{log.location ? `${log.location}, ` : ""}{yearOf(log)}</p>
                    </header>
                    <p className="mt-[var(--leading)] text-small">
                        {codeOf(log)} · {kindOf(log)} · {stageOf(log)}
                    </p>
                    {lede && <p className="mt-[var(--leading)] text-pretty">{lede}</p>}
                    <dl className="mt-[var(--leading)] text-small">
                        {facts.filter(([, v]) => v).map(([k, v]) => (
                            <div key={k} className="grid grid-cols-[6em_1fr]">
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            {/* moves + numbered images */}
            <div className="lg:col-span-9">
                {log.chain?.length ? (
                    log.chain.map((step, i) => (
                        <section key={step.title} className="mb-[calc(var(--leading)*2.5)]">
                            <p className="mb-[var(--leading)] max-w-[44em] text-pretty">
                                <span className="text-small tabular-nums">{ranges[i]}</span>
                                <span className="ml-[1em]">{step.title}.</span>{" "}
                                <span className="text-black/60">{step.because}</span>
                            </p>
                            <ol className="grid grid-cols-2 items-start gap-x-[var(--gap)] gap-y-[calc(var(--leading)*1.5)] sm:grid-cols-3">
                                {step.figures.map((f) => {
                                    const idx = counter++;
                                    return <Thumb key={f.src} n={idx + 1} src={f.src} onOpen={() => setOpen(idx)} />;
                                })}
                            </ol>
                        </section>
                    ))
                ) : (
                    <ol className="grid grid-cols-2 items-start gap-x-[var(--gap)] gap-y-[calc(var(--leading)*1.5)] sm:grid-cols-3">
                        {media.map((m, idx) => (
                            <Thumb key={m.src} n={idx + 1} src={m.src} onOpen={() => setOpen(idx)} />
                        ))}
                    </ol>
                )}
            </div>

            {open !== null && <MediaOverlay media={media} start={open} title={log.title} onClose={() => setOpen(null)} />}
        </article>
    );
}
