import { promises as fs } from "fs";
import path from "path";

/**
 * Homepage "Now building" panel. The copy lives in content/now-building.json
 * so it can be updated without touching layout. The homepage already sets
 * revalidate = 0, so each request reads the current file.
 *
 * Public GitHub activity is not used here: recent public events are almost
 * entirely this website's own pull requests, and the public product repos
 * have not been pushed since March 2026. That is not a reliable account of
 * what was most recently built.
 */

export type NowBuilding = {
  project: string;
  liveName?: string;
  status: string;
  summary: string;
  latestChange: string;
  latestChangeIsPlaceholder: boolean;
  updatedAt: string;
  updatedAtLabel: string;
  url?: string;
  urlLabel?: string;
};

export type NowBuildingView = NowBuilding & {
  updatedAtDisplay: string;
  updatedRelative: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function formatDisplayDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatRelative(iso: string, now: number): string {
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return "";
  const delta = Math.max(0, now - ts);
  const minutes = Math.floor(delta / 60000);
  const hours = Math.floor(delta / 3600000);
  const days = Math.floor(delta / 86400000);
  if (hours < 1) return `${Math.max(1, minutes)} minute${minutes === 1 ? "" : "s"} ago`;
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} ago`;
  return formatDisplayDate(iso);
}

export async function readNowBuilding(
  now: number = Date.now(),
): Promise<NowBuildingView | null> {
  const file = path.join(process.cwd(), "content", "now-building.json");
  let raw: string;
  try {
    raw = await fs.readFile(file, "utf8");
  } catch {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.warn("[now-building] content/now-building.json is not valid JSON");
    return null;
  }

  if (!isRecord(parsed)) return null;

  const project = asString(parsed.project);
  const status = asString(parsed.status);
  const summary = asString(parsed.summary);
  const latestChange = asString(parsed.latestChange);
  const updatedAt = asString(parsed.updatedAt);
  const updatedAtLabel = asString(parsed.updatedAtLabel) ?? "Last updated";

  if (!project || !status || !summary || !latestChange || !updatedAt) {
    console.warn("[now-building] content/now-building.json is missing required fields");
    return null;
  }

  return {
    project,
    liveName: asString(parsed.liveName),
    status,
    summary,
    latestChange,
    latestChangeIsPlaceholder: parsed.latestChangeIsPlaceholder === true,
    updatedAt,
    updatedAtLabel,
    url: asString(parsed.url),
    urlLabel: asString(parsed.urlLabel),
    updatedAtDisplay: formatDisplayDate(updatedAt),
    updatedRelative: formatRelative(updatedAt, now),
  };
}
