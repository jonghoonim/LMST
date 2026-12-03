import { LECTURES, OFFICE_SERVICES, PRIOR_WORKS, PUBLICATIONS, TEACHING } from "@/lib/office";

export const metadata = { title: "About | LMST" };

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <section className="grid grid-cols-1 gap-x-[var(--gap)] pt-[var(--outer-y)] lg:grid-cols-12">
            <h2 className="mb-[var(--leading)] lg:col-span-3">{label}</h2>
            <div className="max-w-[44em] lg:col-span-9">{children}</div>
        </section>
    );
}

export default function AboutPage() {
    return (
        <>
            <Row label="LMST">
                <p className="text-pretty">
                    LMST Architects is an architectural office in Seoul, founded in 2026 by Jonghoon Im.
                    LMST stands for Logic, Matter, Space, Time. The office works on public competitions
                    and on buildings carried from concept through construction documents.
                </p>
                <ul className="mt-[var(--leading)] text-small">
                    {OFFICE_SERVICES.map((s) => <li key={s}>{s}</li>)}
                </ul>
            </Row>

            <Row label="Jonghoon Im">
                <p className="text-pretty">
                    Registered architect (KIRA). Before founding LMST he was Partner Designer at TAAL Architects,
                    where he led built projects from concept to construction documents; for timber, down to member
                    breakdown, CNC fabrication drawings and nesting. He has taught at the Department of Architecture
                    and Architectural Engineering, Seoul National University, since 2015.
                </p>
            </Row>

            <Row label="Before LMST">
                <ol>
                    {PRIOR_WORKS.map((w) => (
                        <li key={w.title} className="mb-[calc(var(--leading)*0.5)]">
                            {w.title}
                            <span className="block text-small text-black/60">{w.firm} · {w.role}</span>
                        </li>
                    ))}
                </ol>
            </Row>

            <Row label="Teaching">
                <ol>
                    {TEACHING.map((t) => (
                        <li key={t.course} className="grid grid-cols-[1fr_auto] gap-x-[var(--gap)]">
                            <span>{t.course}<span className="text-small text-black/60"> · {t.dept}</span></span>
                            <span className="text-small tabular-nums">{t.years}</span>
                        </li>
                    ))}
                </ol>
            </Row>

            <Row label="Writing and Lectures">
                <ol>
                    {PUBLICATIONS.map((p) => (
                        <li key={p.title} className="mb-[calc(var(--leading)*0.5)]">
                            {p.title}
                            <span className="block text-small text-black/60">{p.authors} · {p.venue}, {p.year}</span>
                        </li>
                    ))}
                    {LECTURES.map((l) => (
                        <li key={l.title}>
                            {l.title}
                            <span className="block text-small text-black/60">{l.venue}, {l.year}</span>
                        </li>
                    ))}
                </ol>
            </Row>
        </>
    );
}
