export function norm(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/provincia de |ciudad de /g, '')
    .trim();
}

export function matchProvincia(stateStr, provincias) {
  const s = norm(stateStr);
  let best = null;
  let len = 0;
  for (const p of provincias) {
    const key = norm(p === 'CABA' ? 'ciudad autonoma de buenos aires' : p);
    if (s.includes(key) && key.length > len) {
      best = p;
      len = key.length;
    }
  }
  if (!best && /autonoma|caba|capital federal/.test(s)) best = 'CABA';
  return best;
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function sanitizePathSegment(s) {
  return String(s).replace(/[/\\#?]/g, '_').slice(0, 120);
}

export function resize(file, max, q) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > h && w > max) {
          h = (h * max) / w;
          w = max;
        } else if (h >= w && h > max) {
          w = (w * max) / h;
          h = max;
        }
        const cv = document.createElement('canvas');
        cv.width = w;
        cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        res(cv.toDataURL('image/jpeg', q));
      };
      img.onerror = rej;
      img.src = fr.result;
    };
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}

export async function dataUrlToBlob(dataUrl) {
  const res = await fetch(dataUrl);
  return res.blob();
}

export function defaultMeta() {
  return {
    counts: {},
    hasArt: {},
    vcredits: {},
    vclaim: {},
    places: { prov: [], pais: [] },
    place: null,
    reto: null,
    visits: { prov: {}, pais: {} },
    localPack: null,
    country: '',
    spotify: null,
  };
}

export function normalizeMeta(raw) {
  const META = { ...defaultMeta(), ...(raw || {}) };
  META.counts = META.counts || {};
  META.hasArt = META.hasArt || {};
  META.vcredits = META.vcredits || {};
  META.vclaim = META.vclaim || {};
  META.places = META.places || { prov: [], pais: [] };
  META.visits = META.visits || { prov: {}, pais: {} };
  META.visits.prov = META.visits.prov || {};
  META.visits.pais = META.visits.pais || {};
  META.country = META.country || (META.place && META.place.pais) || '';
  return META;
}
