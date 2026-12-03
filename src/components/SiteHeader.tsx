"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { INITIAL_LOGS } from "@/lib/data";
import { codeOf, kindOf, yearOf } from "@/lib/entries";

function IndexOverlay({ onClose }: { onClose: () => void }) {
    const [kind, setKind] = useState<string | null>(null);
    const kinds = useMemo(() => Array.from(new Set(INITIAL_LOGS.map(kindOf))).sort(), []);
    const rows = kind ? INITIAL_LOGS.filter((l) => kindOf(l) === kind) : INITIAL_LOGS;
    const years = Array.from(new Set(rows.map(yearOf)));

    useEffect(() => {
        const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.documentElement.style.overflow = "hidden";
        window.addEventListener("keydown", key);
        return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", key); };
    }, [onClose]);

    return (
        <nav className="fixed inset-0 top-[var(--header-h)] z-40 overflow-y-auto bg-white px-[var(--outer-x)] pb-24">
            <p className="mb-[calc(var(--leading)*1.5)]">
                {kinds.map((k, i) => (
                    <span key={k}>
                        <button onClick={() => setKind(kind === k ? null : k)} className={kind === k ? "underline underline-offset-[0.15em]" : "hover:underline"}>{k}</button>
                        {i < kinds.length - 1 && ", "}
                    </span>
                ))}
            </p>
            <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-[var(--leading)] sm:grid-cols-2 lg:grid-cols-4">
                {years.map((y) => (
                    <div key={y}>
                        <h3 className="mb-[var(--leading)]">{y}</h3>
                        <ol>
                            {rows.filter((l) => yearOf(l) === y).map((l) => (
                                <li key={l.id}>
                                    <Link href={`/#${l.id}`} onClick={onClose} className="group relative block pl-[1.5em]">
                                        <span className="absolute left-0 top-[0.3em] hidden h-[0.6em] w-[0.6em] rounded-full bg-black group-hover:block" />
                                        {l.title}
                                        <span className="ml-[0.5em] text-small text-black/50">{codeOf(l)}</span>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </nav>
    );
}

export function SiteHeader() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center gap-[1.5em] bg-white px-[var(--outer-x)]">
                <Link href="/" onClick={() => setOpen(false)} className="mr-[var(--gap)]">LMST</Link>
                <button onClick={() => setOpen(!open)} className={open ? "underline underline-offset-[0.15em]" : "hover:underline"}>
                    {open ? "Close" : "Index"}
                </button>
                <Link href="/about" onClick={() => setOpen(false)} className="hover:underline">About</Link>
                <Link href="/contact" onClick={() => setOpen(false)} className="hover:underline">Contact</Link>
            </header>
            {open && <IndexOverlay onClose={() => setOpen(false)} />}
        </>
    );
}
