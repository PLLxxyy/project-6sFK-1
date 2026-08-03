// 跨页钻取导航契约。
// 成本分析页点击异常成本告警条跳转到运输监控页时，通过 React Router 的 location.state
// 携带钻取目标，运输监控页据此驱动筛选选中态并选中对应运单。

import { ShipmentStatus } from '../types/enums';

// location.state 中承载钻取信息的字段名。
export const SHIPMENT_DRILLDOWN_STATE_KEY = 'shipmentDrilldown';

export interface ShipmentDrilldown {
  // 需要选中的运单 ID。
  shipmentId: string;
  // 用于驱动分组筛选组件的筛选值（一般取该运单自身状态，保证其在筛选后可见）。
  status: ShipmentStatus;
}
