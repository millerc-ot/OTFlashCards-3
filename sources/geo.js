/**
 * Map math for the Fertile Crescent frame.
 * Web Mercator, 25°E–56°E, 39.6°N down to 24.92757°N. See projection in content.js.
 */

const DEG = Math.PI / 180;
export const LON_MIN = 25;
export const LON_MAX = 56;
export const LAT_MAX = 39.6;
export const LAT_MIN = 24.927570186739153;

export function mercator(latDeg) {
  const phi = latDeg * DEG;
  return Math.log(Math.tan(Math.PI / 4 + phi / 2));
}

const M_TOP = mercator(LAT_MAX);
const M_BOT = mercator(LAT_MIN);
const M_SPAN = M_TOP - M_BOT;

/** Normalized map position, x and y each 0–1 (y grows south). */
export function projectNorm(lon, lat) {
  return [(lon - LON_MIN) / (LON_MAX - LON_MIN), (M_TOP - mercator(lat)) / M_SPAN];
}

export function unprojectNorm(x, y) {
  const lon = LON_MIN + x * (LON_MAX - LON_MIN);
  const m = M_TOP - y * M_SPAN;
  const lat = (2 * Math.atan(Math.exp(m)) - Math.PI / 2) / DEG;
  return [lon, lat];
}

export function distKm(lon1, lat1, lon2, lat2) {
  const dLat = (lat2 - lat1) * DEG;
  const dLon = (lon2 - lon1) * DEG;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distPointToSegKm(lon, lat, a, b) {
  // Sample in lon/lat. Short segments (rivers, coasts) are accurate enough in km
  // if we project the closest point in an equirectangular frame.
  const lat0 = ((a[1] + b[1]) / 2) * DEG;
  const kx = 111.32 * Math.cos(lat0);
  const ky = 110.57;
  const ax = a[0] * kx;
  const ay = a[1] * ky;
  const bx = b[0] * kx;
  const by = b[1] * ky;
  const px = lon * kx;
  const py = lat * ky;
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy || 1;
  let t = ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return Math.hypot(px - cx, py - cy);
}

export function distToLineKm(lon, lat, line) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    best = Math.min(best, distPointToSegKm(lon, lat, line[i - 1], line[i]));
  }
  return best;
}

export function distToRingKm(lon, lat, ring) {
  if (pointInRing(lon, lat, ring)) return 0;
  let best = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    best = Math.min(best, distPointToSegKm(lon, lat, ring[j], ring[i]));
  }
  return best;
}

function polygonHit(item, lon, lat) {
  if (!item.polygons?.length) return false;
  if (item.polygons.some((ring) => pointInRing(lon, lat, ring))) return true;
  if (item.bufferKm) {
    return item.polygons.some((ring) => distToRingKm(lon, lat, ring) <= item.bufferKm);
  }
  return false;
}

/** True when the tap is on this item's own geometry. */
export function geoMatch(item, lon, lat, byId) {
  let hit = false;
  if (polygonHit(item, lon, lat)) hit = true;
  if (!hit && item.lines?.length) {
    const corridor = item.corridorKm ?? 28;
    const d = Math.min(...item.lines.map((line) => distToLineKm(lon, lat, line)));
    if (d <= corridor) hit = true;
  }
  if (!hit && item.point) {
    const d = distKm(item.point[0], item.point[1], lon, lat);
    if (d <= (item.radiusKm ?? 40)) hit = true;
  }
  if (!hit) return false;
  if (item.loseTo && byId) {
    for (const id of item.loseTo) {
      const other = byId[id];
      if (other && polygonHit(other, lon, lat)) return false;
    }
  }
  return true;
}

/**
 * A find-it tap. Geographic match wins. Points lose to a nearer capital and to
 * a water polygon they do not sit in (Jerusalem must not swallow the Dead Sea).
 * Rivers lose to a nearer river.
 */
export function gradeTap(target, lon, lat, pool, byId) {
  if (!geoMatch(target, lon, lat, byId)) return false;
  if (target.point) {
    const d = distKm(target.point[0], target.point[1], lon, lat);
    for (const other of pool) {
      if (!other.point || other.id === target.id) continue;
      if (distKm(other.point[0], other.point[1], lon, lat) + 0.5 < d) return false;
    }
    for (const other of pool) {
      if (other.id === target.id || other.kind !== "water" || !other.polygons) continue;
      if (polygonHit(other, lon, lat)) return false;
    }
  }
  if (target.lines?.length && !target.polygons?.length) {
    const d = Math.min(...target.lines.map((line) => distToLineKm(lon, lat, line)));
    for (const other of pool) {
      if (other.id === target.id || !other.lines?.length) continue;
      const od = Math.min(...other.lines.map((line) => distToLineKm(lon, lat, line)));
      if (od + 0.5 < d) return false;
    }
  }
  return true;
}

function distToSegPx(px, py, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy || 1;
  let t = ((px - a.x) * dx + (py - a.y) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
}

/** Pixel distance from a viewport point to an item. 0 when inside a polygon. */
export function screenDistance(item, lon, lat, sx, sy, toScreen) {
  if (item.polygons?.some((ring) => pointInRing(lon, lat, ring))) return 0;
  let best = Infinity;
  const lines = [...(item.lines || []), ...(item.polygons || [])];
  for (const line of lines) {
    const pts = line.map(([lo, la]) => toScreen(lo, la));
    for (let i = 0; i < pts.length; i++) {
      best = Math.min(best, Math.hypot(pts[i].x - sx, pts[i].y - sy));
      if (i > 0) best = Math.min(best, distToSegPx(sx, sy, pts[i - 1], pts[i]));
    }
  }
  if (item.point) {
    const p = toScreen(item.point[0], item.point[1]);
    best = Math.min(best, Math.hypot(p.x - sx, p.y - sy));
  }
  const anchor = item.anchor || item.point;
  if (anchor) {
    const p = toScreen(anchor[0], anchor[1]);
    best = Math.min(best, Math.hypot(p.x - sx, p.y - sy));
  }
  return best;
}

export function nearestOnScreen(pool, lon, lat, sx, sy, toScreen) {
  let best = null;
  for (const item of pool) {
    const d = screenDistance(item, lon, lat, sx, sy, toScreen);
    if (!best || d < best.d) best = { item, d };
  }
  return best;
}

/** Find-it is correct for a geographic hit, or for the nearest item within 22px (a 44px target). */
export function isCorrectTap(target, lon, lat, pool, byId, sx, sy, toScreen) {
  if (gradeTap(target, lon, lat, pool, byId)) return true;
  const nearest = nearestOnScreen(pool, lon, lat, sx, sy, toScreen);
  return Boolean(nearest && nearest.item.id === target.id && nearest.d <= 22);
}

export function shuffle(list, rng = Math.random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function choicesFor(item, pool) {
  const sameName = new Set([item.name]);
  const distractors = [];
  for (const candidate of shuffle(pool.filter((other) => other.unit === item.unit && other.id !== item.id))) {
    if (sameName.has(candidate.name)) continue;
    sameName.add(candidate.name);
    distractors.push(candidate);
    if (distractors.length === 3) break;
  }
  return shuffle([item, ...distractors]);
}
