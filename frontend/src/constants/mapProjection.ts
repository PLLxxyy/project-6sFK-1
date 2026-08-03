import { GeoPoint } from '../types/shipment';

export const MAP_BOUNDS = {
  lngMin: 100,
  lngMax: 128,
  latMin: 20,
  latMax: 44,
} as const;

const LNG_RANGE = MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin;
const LAT_RANGE = MAP_BOUNDS.latMax - MAP_BOUNDS.latMin;

export interface MapPosition {
  left: string;
  top: string;
}

export function projectGeoPoint(point: GeoPoint): MapPosition {
  return {
    left: `${((point.lng - MAP_BOUNDS.lngMin) / LNG_RANGE) * 100}%`,
    top: `${(1 - (point.lat - MAP_BOUNDS.latMin) / LAT_RANGE) * 100}%`,
  };
}
