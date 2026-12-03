import { notFound } from "next/navigation";
import { INITIAL_LOGS } from "@/lib/data";
import { ProjectEntry } from "@/components/ProjectEntry";

export function generateStaticParams() {
    return INITIAL_LOGS.map((l) => ({ id: l.id }));
}

export default async function LogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const log = INITIAL_LOGS.find((l) => l.id === id);
    if (!log) notFound();
    return <ProjectEntry log={log} />;
}
