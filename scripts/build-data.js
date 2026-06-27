const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'album-de-la-vida.html');
const outPath = path.join(__dirname, '..', 'js', 'data.js');

const h = fs.readFileSync(htmlPath, 'utf8');
const s = h.indexOf('const CATS=[');
const tail = h.indexOf('function norm', h.indexOf('const PAISES_COMUNES'));
const mid = h.slice(s, tail).replace(/^const /gm, 'export const ');

const footer = `
export const BASE = {};
export const TIERS = {};
export let TOTAL = 0;

let LOCAL_BASE_IDS = [];
let LOCAL_TIER_IDS = [];

export function buildStaticTiers() {
  Object.keys(BASE).forEach((k) => delete BASE[k]);
  Object.keys(TIERS).forEach((k) => {
    if (!LOCAL_TIER_IDS.includes(k)) delete TIERS[k];
  });
  let total = 0;
  CATS.forEach((c) =>
    c.ach.forEach((a) => {
      BASE[a.id] = { ...a, catId: c.id, catName: c.name };
      a.t.forEach((target, i) => {
        const id = a.id + '#' + i;
        TIERS[id] = {
          id,
          baseId: a.id,
          idx: i,
          target,
          name: a.name,
          emoji: a.emoji,
          unit: a.unit,
          catId: c.id,
          catName: c.name,
          meta: !!a.meta,
          data: a.data || null,
          stat: a.stat || null,
          place: a.place || null,
          tiers: a.t,
        };
        if (!a.meta) total++;
      });
    })
  );
  TOTAL = total;
}

export function computeTotal() {
  let n = 0;
  for (const id in TIERS) {
    if (!TIERS[id].meta) n++;
  }
  return n;
}

export function achOf(c, meta) {
  return c.dynamic && meta?.localPack?.items?.length ? meta.localPack.items : c.ach;
}

export function rebuildDynamic(meta) {
  LOCAL_TIER_IDS.forEach((id) => delete TIERS[id]);
  LOCAL_BASE_IDS.forEach((id) => delete BASE[id]);
  LOCAL_BASE_IDS = [];
  LOCAL_TIER_IDS = [];
  const items = meta?.localPack?.items || [];
  items.forEach((a) => {
    BASE[a.id] = { ...a, catId: 'local', catName: 'Sabor Local' };
    LOCAL_BASE_IDS.push(a.id);
    a.t.forEach((target, i) => {
      const id = a.id + '#' + i;
      TIERS[id] = {
        id,
        baseId: a.id,
        idx: i,
        target,
        name: a.name,
        emoji: a.emoji,
        unit: a.unit,
        catId: 'local',
        catName: 'Sabor Local',
        meta: false,
        data: null,
        stat: null,
        place: null,
        tiers: a.t,
      };
      LOCAL_TIER_IDS.push(id);
    });
  });
  TOTAL = computeTotal();
}

buildStaticTiers();
`;

fs.writeFileSync(outPath, `/** Categorías y logros base del álbum */\n${mid}\n${footer}`);
console.log('Wrote', outPath);
