// 地图点位投影规则与边界常量。
// 运单详情（ShipmentMonitor）与车队地图（FleetTracking）共用同一套投影，
// 保证同一坐标在两个视图中的落点一致。

export interface GeoPoint {
  lat: number;
  lng: number;
}

// 地图矩形覆盖的经纬度边界（覆盖国内主要枢纽区域）。
export const MAP_BOUNDS = {
  lngMin: 100,
  lngSpan: 28,
  latMin: 20,
  latSpan: 24,
} as const;

// 将经纬度投影为地图容器内的百分比坐标（left / top）。
export function projectPoint(point: GeoPoint): { left: number; top: number } {
  return {
    left: ((point.lng - MAP_BOUNDS.lngMin) / MAP_BOUNDS.lngSpan) * 100,
    top: (1 - (point.lat - MAP_BOUNDS.latMin) / MAP_BOUNDS.latSpan) * 100,
  };
}

// 直接返回可用于内联 style 的百分比字符串。
export function projectToStyle(point: GeoPoint): { left: string; top: string } {
  const { left, top } = projectPoint(point);
  return { left: `${left}%`, top: `${top}%` };
}
