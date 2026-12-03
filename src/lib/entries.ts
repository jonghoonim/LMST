import type { ChainStep, ProjectLog } from "@/lib/data";

// Typology used by the Index filter. Plain nouns, like the building it is.
const KIND: Record<string, string> = {
    LOG_2609: "Museum",
    LOG_2606: "Workplace",
    LOG_2506: "Product",
    LOG_2505: "School",
    LOG_2503: "Museum",
    LOG_2501: "Civic Building",
    LOG_2403: "Garden",
    LOG_2402: "School",
    LOG_2401: "School",
};

export const kindOf = (log: ProjectLog) => KIND[log.id] ?? "Other";

export const codeOf = (log: ProjectLog) => log.id.replace("LOG_", "LMST-");

export const yearOf = (log: ProjectLog) => {
    const m = log.phase.match(/(19|20)\d{2}/);
    return m ? m[0] : log.date.slice(0, 4);
};

// "Competition (2nd Prize)" -> "Competition, 2nd Prize"; "Completed (2025)" -> "Completed"
export const stageOf = (log: ProjectLog) =>
    log.phase.replace(/\s*\((19|20)\d{2}\)/, "").replace(/\s*\(([^)]+)\)/, ", $1");

export type Media = { src: string; caption?: string; step?: number };

// The ordered images of an entry. With a chain, images follow the moves; otherwise whatever exists.
export function mediaOf(log: ProjectLog): Media[] {
    if (log.chain?.length) {
        return log.chain.flatMap((s, i) => s.figures.map((f) => ({ src: f.src, caption: f.caption, step: i })));
    }
    const seen = new Set<string>();
    const out: Media[] = [];
    const add = (src?: string, caption?: string) => {
        if (src && !seen.has(src)) { seen.add(src); out.push({ src, caption }); }
    };
    add(log.finalImage);
    log.images?.forEach((s) => add(s));
    log.archive?.forEach((a) => add(a.src, a.label));
    return out;
}

// Number range of the images that belong to each move, e.g. "4~9".
export function stepRanges(chain: ChainStep[]) {
    let n = 0;
    return chain.map((s) => {
        const from = n + 1;
        n += s.figures.length;
        return from === n ? `${from}` : `${from}~${n}`;
    });
}

export const firstParagraph = (text?: string) =>
    (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^\[.*\]$/.test(p) && p.length > 60) ?? "";
