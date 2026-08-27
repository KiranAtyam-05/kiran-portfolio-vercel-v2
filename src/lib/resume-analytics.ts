const KEY = "resume:download-count";
const EVENT = "resume-download-count";

export function getResumeDownloadCount(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(KEY);
  const n = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function trackResumeDownload(source: string): number {
  if (typeof window === "undefined") return 0;
  const next = getResumeDownloadCount() + 1;
  window.localStorage.setItem(KEY, String(next));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));

  // Forward to any analytics layer that happens to be present.
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  w.gtag?.("event", "resume_download", { source });
  w.dataLayer?.push({ event: "resume_download", source });

  return next;
}

export function subscribeResumeDownloads(cb: (count: number) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb(getResumeDownloadCount());
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
