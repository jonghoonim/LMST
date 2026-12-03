import { INITIAL_LOGS } from "@/lib/data";
import { ProjectEntry } from "@/components/ProjectEntry";

// All work on one page, newest first.
export default function Home() {
    return (
        <>
            {INITIAL_LOGS.map((log) => (
                <ProjectEntry key={log.id} log={log} />
            ))}
        </>
    );
}
