import { GeoPoint } from '../types';

export const MAP_BOUNDS = {
  lngMin: 100,
  lngMax: 128,
  latMin: 20,
  latMax: 44,
} as const;

const MAP_LNG_SPAN = MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin;
const MAP_LAT_SPAN = MAP_BOUNDS.latMax - MAP_BOUNDS.latMin;

export function projectGeoPoint(point: GeoPoint): { left: string; top: string } {
  return {
    left: `${((point.lng - MAP_BOUNDS.lngMin) / MAP_LNG_SPAN) * 100}%`,
    top: `${(1 - (point.lat - MAP_BOUNDS.latMin) / MAP_LAT_SPAN) * 100}%`,
  };
}
