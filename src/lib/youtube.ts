import { decodeHtml } from "./format";

const API_KEY = "AIzaSyBZwVtRpd9mtnWb7heE8EX5YgrppqNzc64";
const BASE = "https://www.googleapis.com/youtube/v3";

export type Order = "relevance" | "date";

export interface Video {
  id: string;
  title: string;
  description: string;
  channel: string;
  publishedAt: string;
  thumbnail: string;
  duration: string | null;
  views: number | null;
}

/** Cache in memoria: niente chiamate duplicate (la quota search costa cara). */
const cache = new Map<string, Video[]>();

async function readError(res: Response): Promise<string> {
  let msg = `Errore YouTube API (HTTP ${res.status})`;
  try {
    const j = await res.json();
    const detail: string | undefined = j?.error?.message;
    if (detail) msg = detail;
    if (res.status === 403 && /quota/i.test(detail ?? "")) {
      msg = "Quota giornaliera della YouTube API esaurita. Riprova più tardi.";
    }
  } catch {
    /* corpo non JSON */
  }
  return msg;
}

export async function fetchCategoryVideos(
  query: string,
  order: Order,
  useCache = true
): Promise<Video[]> {
  const key = `${query}::${order}`;
  if (useCache && cache.has(key)) return cache.get(key) as Video[];

  const searchUrl = new URL(`${BASE}/search`);
  searchUrl.search = new URLSearchParams({
    part: "snippet",
    type: "video",
    q: query,
    order,
    maxResults: "12",
    key: API_KEY,
    relevanceLanguage: "it",
    regionCode: "IT",
    videoEmbeddable: "true",
    safeSearch: "none",
  }).toString();

  const sRes = await fetch(searchUrl.toString());
  if (!sRes.ok) throw new Error(await readError(sRes));
  const sJson = await sRes.json();

  const items: any[] = (sJson.items ?? []).filter((i: any) => i?.id?.videoId);
  if (items.length === 0) return [];

  // Secondo passaggio (costo 1 unità): durata + visualizzazioni reali.
  const ids = items.map((i) => i.id.videoId).join(",");
  const vUrl = new URL(`${BASE}/videos`);
  vUrl.search = new URLSearchParams({
    part: "contentDetails,statistics",
    id: ids,
    key: API_KEY,
  }).toString();

  const details = new Map<string, { duration?: string; views?: string }>();
  try {
    const vRes = await fetch(vUrl.toString());
    if (vRes.ok) {
      const vJson = await vRes.json();
      for (const it of vJson.items ?? []) {
        details.set(it.id, {
          duration: it?.contentDetails?.duration,
          views: it?.statistics?.viewCount,
        });
      }
    }
  } catch {
    /* dettagli opzionali: si procede anche senza */
  }

  const videos: Video[] = items.map((i: any) => {
    const d = details.get(i.id.videoId);
    return {
      id: i.id.videoId,
      title: decodeHtml(i.snippet.title),
      description: decodeHtml(i.snippet.description),
      channel: decodeHtml(i.snippet.channelTitle),
      publishedAt: i.snippet.publishedAt,
      thumbnail:
        i.snippet.thumbnails?.medium?.url ??
        i.snippet.thumbnails?.default?.url ??
        `https://i.ytimg.com/vi/${i.id.videoId}/mqdefault.jpg`,
      duration: d?.duration ?? null,
      views: d?.views ? Number(d.views) : null,
    };
  });

  cache.set(key, videos);
  return videos;
}
