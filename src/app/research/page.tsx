import { TEACHING, PUBLICATIONS, LECTURES } from "@/lib/office";
import { clsx } from "clsx";

export const metadata = { title: "RESEARCH | LMST" };

function SectionHead({ no, label, count }: { no: string; label: string; count: number }) {
    return (
        <div className="mb-3 flex items-baseline justify-between border-b border-black pb-1">
            <h2 className="bg-black px-1 text-white">{no} {label}</h2>
            <span className="text-zinc-400">{count} {count === 1 ? "ENTRY" : "ENTRIES"}</span>
        </div>
    );
}

export default function ResearchPage() {
    return (
        <main className="min-h-screen w-full bg-[#F4F4F4] pt-20 px-4 pb-24 font-mono text-xs sm:text-sm">
            <h1 className="mb-2 font-bold text-lg">/ROOT/RESEARCH</h1>
            <p className="mb-10 max-w-2xl text-zinc-500">
                Teaching, writing and lectures. Design computing in the studio and design computing in practice run on the same kernel.
            </p>

            {/* 1.0 TEACHING */}
            <section className="mb-12">
                <SectionHead no="1.0" label="TEACHING" count={TEACHING.length} />
                <div className="text-black/50 hidden sm:grid grid-cols-[2fr_1.5fr_1fr_100px] pb-1">
                    <div>COURSE</div><div>DEPARTMENT</div><div>YEARS</div><div className="text-right">STATUS</div>
                </div>
                {TEACHING.map((t) => (
                    <div key={t.course} className="grid grid-cols-1 sm:grid-cols-[2fr_1.5fr_1fr_100px] border-b border-black/10 py-2 hover:bg-[#00FF00]">
                        <div className="font-bold">{t.course}</div>
                        <div className="text-zinc-600">{t.dept}</div>
                        <div className="tabular-nums text-zinc-600">{t.years}</div>
                        <div className={clsx("sm:text-right font-bold", t.status === "RUNNING" ? "text-green-600" : "text-zinc-400")}>
                            [{t.status}]
                        </div>
                    </div>
                ))}
                <div className="mt-2 text-zinc-400">
                    Seoul National University, Department of Architecture and Architectural Engineering · Instructor since 2015
                </div>
            </section>

            {/* 2.0 PUBLICATIONS */}
            <section className="mb-12">
                <SectionHead no="2.0" label="PUBLICATIONS" count={PUBLICATIONS.length} />
                {PUBLICATIONS.map((p) => (
                    <div key={p.title} className="grid grid-cols-[60px_1fr] gap-2 border-b border-black/10 py-2">
                        <div className="tabular-nums text-zinc-400">[{p.year}]</div>
                        <div>
                            <div className="font-bold">{p.title}</div>
                            <div className="text-zinc-600">{p.authors}</div>
                            <div className="text-zinc-500 italic">{p.venue}</div>
                        </div>
                    </div>
                ))}
            </section>

            {/* 3.0 LECTURES */}
            <section className="mb-12">
                <SectionHead no="3.0" label="LECTURES" count={LECTURES.length} />
                {LECTURES.map((l) => (
                    <div key={l.title + l.venue} className="grid grid-cols-[60px_1fr] gap-2 border-b border-black/10 py-2">
                        <div className="tabular-nums text-zinc-400">[{l.year}]</div>
                        <div>
                            <span className="font-bold">{l.title}</span>
                            <span className="text-zinc-500"> · {l.venue}</span>
                        </div>
                    </div>
                ))}
            </section>

            {/* 4.0 NOTES (reserved) */}
            <section>
                <SectionHead no="4.0" label="NOTES" count={0} />
                <div className="text-zinc-400 italic">
                    &gt; NO_ENTRIES_YET. Research notes from practice will be written here when there is something to record.
                </div>
            </section>
        </main>
    );
}
