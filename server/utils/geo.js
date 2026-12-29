// Great-circle distance between two lat/lng points, in kilometers (Haversine formula)
const toRad = (deg) => (deg * Math.PI) / 180;

const getDistanceKm = (lat1, lon1, lat2, lon2) => {
  if ([lat1, lon1, lat2, lon2].some((v) => v === undefined || v === null || Number.isNaN(v))) {
    return null;
  }
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Attaches distanceKm to each doc (expects plain objects with latitude/longitude)
// and optionally filters/sorts by it. Docs missing coordinates are kept (distanceKm: null)
// unless dropMissing is true.
const withDistance = (docs, lat, lng, { radiusKm, dropMissing = false, sort = true } = {}) => {
  const hasOrigin = lat !== undefined && lat !== null && lng !== undefined && lng !== null;
  if (!hasOrigin) return docs;

  const enriched = docs
    .map((doc) => {
      const d = doc.toObject ? doc.toObject() : doc;
      const distanceKm = getDistanceKm(Number(lat), Number(lng), d.latitude, d.longitude);
      return { ...d, distanceKm: distanceKm === null ? null : Math.round(distanceKm * 10) / 10 };
    })
    .filter((d) => {
      if (d.distanceKm === null) return !dropMissing;
      if (radiusKm) return d.distanceKm <= Number(radiusKm);
      return true;
    });

  if (sort) {
    enriched.sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    });
  }

  return enriched;
};

module.exports = { getDistanceKm, withDistance };
