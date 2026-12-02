import { useEffect, useState } from "react";
import { releaseApiUrl } from "../lib/platform";

/*
  Ambil release terbaru dari GitHub lewat API publik (tanpa token).

  Mode-aware: dipanggil dengan config mode aktif — useRelease(content.config).
  - Di-cache di sessionStorage PER REPO, jadi satu pengunjung tidak
    menghabiskan kuota 60 request/jam setiap pindah mode/refresh.
  - Gagal / repo belum punya release → release null, situs tetap jalan
    (tombol jatuh ke config.platforms[*].url lalu #download).
*/

const CACHE_PREFIX = "asik:release:";
const inflight = new Map();

function cacheKey(url) {
  return CACHE_PREFIX + url;
}

function readCache(url) {
  try {
    const raw = sessionStorage.getItem(cacheKey(url));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(url, value) {
  try {
    sessionStorage.setItem(cacheKey(url), JSON.stringify(value));
  } catch {
    /* mode privat: abaikan, cukup tidak di-cache */
  }
}

function loadRelease(url, timeout) {
  if (!url) return Promise.resolve(null);

  const cached = readCache(url);
  if (cached) return Promise.resolve(cached);
  if (inflight.has(url)) return inflight.get(url);

  const job = (async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout || 6000);
    try {
      const res = await fetch(url, {
        signal: ctrl.signal,
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return null; // 404 = belum ada release, 403 = rate limit
      const data = await res.json();
      const brief = {
        tag_name: data.tag_name,
        name: data.name,
        published_at: data.published_at,
        prerelease: !!data.prerelease,
        assets: (data.assets || []).map(a => ({
          name: a.name,
          size: a.size,
          download_count: a.download_count,
          browser_download_url: a.browser_download_url
        }))
      };
      writeCache(url, brief);
      return brief;
    } catch {
      return null; // offline / timeout / diblokir ekstensi
    } finally {
      clearTimeout(timer);
      inflight.delete(url);
    }
  })();

  inflight.set(url, job);
  return job;
}

export default function useRelease(cfg) {
  const url = releaseApiUrl(cfg);
  const [state, setState] = useState(() => ({
    url,
    release: readCache(url),
    loading: !readCache(url) && !!url
  }));

  useEffect(() => {
    let alive = true;
    if (!url) {
      setState({ url, release: null, loading: false });
      return () => {
        alive = false;
      };
    }

    const cached = readCache(url);
    if (cached) {
      setState({ url, release: cached, loading: false });
      return () => {
        alive = false;
      };
    }

    setState(prev => (prev.url === url ? prev : { url, release: null, loading: true }));
    loadRelease(url, cfg?.github?.timeout).then(release => {
      if (alive) setState({ url, release, loading: false });
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return state;
}
