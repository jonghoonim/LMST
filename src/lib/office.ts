// OFFICE / RESEARCH data. Facts only — anything unverified stays out.

export const OFFICE_REGISTRY = [
    { key: "NAME", value: "LMST Architects (건축사사무소 LMST)" },
    { key: "DEFINITION", value: "Logic · Matter · Space · Time" },
    { key: "PRINCIPAL", value: "Jonghoon Im, Registered Architect (KIRA)" },
    { key: "REGISTERED", value: "2026.03.04 (Architectural office registration, Seoul)" },
    { key: "LOCATION", value: "B1 Garage 187, 150 Yeongdeungpo-ro, Yeongdeungpo-gu, Seoul" },
];

export const OFFICE_SERVICES = [
    "Design competitions (public architecture)",
    "Schematic / design development / construction documents",
    "BIM workflow (Revit) and computational design (Rhino, Grasshopper)",
    "Timber structure: member breakdown, CNC fabrication drawings, nesting",
];

// Construction-document projects led before LMST. Credit rule: FIRM + ROLE always shown.
export type PriorWork = { title: string; firm: string; role: string };

export const PRIOR_WORKS: PriorWork[] = [
    { title: "SNU Gwanak Arboretum, Education and Management Building", firm: "TAAL Architects", role: "Partner Designer · concept to construction documents" },
    { title: "SNU Southern Research Forest (Kim Swoo Geun Preview Award 2016)", firm: "TAAL Architects", role: "Partner Designer · concept to construction documents" },
    { title: "Hwaseong Coffee Complex", firm: "TAAL Architects", role: "Partner Designer · concept to construction documents" },
    { title: "Songpa Wirye Kindergarten", firm: "TAAL Architects", role: "Partner Designer · concept to construction documents" },
    { title: "Everland Forest Dome", firm: "TAAL Architects", role: "Partner Designer · concept to construction documents" },
    { title: "Kwangshin High School", firm: "TAAL Architects", role: "Partner Designer" },
];

export type TeachingEntry = { course: string; dept: string; years: string; status: "RUNNING" | "CLOSED" };

export const TEACHING: TeachingEntry[] = [
    { course: "Design Computing", dept: "SNU Architecture", years: "2015 ~ 2026", status: "RUNNING" },
    { course: "Digital Design Studio", dept: "SNU Architecture", years: "2017 ~ 2026", status: "RUNNING" },
    { course: "Foundation Studio 4 (Core 4)", dept: "SNU Architecture", years: "2017 ~ 2026", status: "RUNNING" },
    { course: "Foundation Studio 3", dept: "SNU Architecture", years: "2019, 2026", status: "RUNNING" },
    { course: "3D Design", dept: "SNU Fashion Design", years: "2020, 2022", status: "CLOSED" },
];

export const PUBLICATIONS = [
    {
        year: "2015",
        title: "Typological Design Strategy of FOA's Architecture",
        authors: "Jonghoon Im, Jiae Han",
        venue: "Journal of Asian Architecture and Building Engineering (JAABE)",
    },
];

export const LECTURES = [
    { year: "2026", title: "Rhino / Grasshopper lectures", venue: "Korea National University of Transportation" },
];
