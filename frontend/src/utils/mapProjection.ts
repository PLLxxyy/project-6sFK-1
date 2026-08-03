export const MAP_BOUNDS = {
  minLng: 100,
  lngSpan: 28,
  minLat: 20,
  latSpan: 24,
} as const;

export interface GeoPoint {
  lat: number;
  lng: number;
}

export function projectToPercent(point: GeoPoint): { left: string; top: string } {
  return {
    left: `${((point.lng - MAP_BOUNDS.minLng) / MAP_BOUNDS.lngSpan) * 100}%`,
    top: `${(1 - (point.lat - MAP_BOUNDS.minLat) / MAP_BOUNDS.latSpan) * 100}%`,
  };
}
