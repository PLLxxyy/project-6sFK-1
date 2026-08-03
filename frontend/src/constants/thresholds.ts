// 业务阈值常量集中定义。
// 延误预警、高位仓、单位成本、TOP N 等阈值统一在此维护，各页面统一引用，
// 避免同一口径散落在多个页面各自硬编码。

// 延误预警窗口：预计到达但尚未签收，且 ETA 落在该窗口内视为延误预警。
export const DELAY_WARNING_HOURS = 36;
export const DELAY_WARNING_MS = DELAY_WARNING_HOURS * 60 * 60 * 1000;

// 仪表盘延误预警从 warning 升级为 danger 的单量阈值。
export const DELAY_ALERT_DANGER_COUNT = 4;

// 高位仓：容量占用率超过该比例视为高位仓（0-1）。
export const HIGH_CAPACITY_RATIO = 0.85;

// 仓库分析平均占用率触发“up”趋势的比例（百分比）。
export const HIGH_OCCUPANCY_PERCENT = 80;

// 单位运输成本异常阈值（元/kg）。
export const UNIT_COST_ANOMALY = 2.2;

// 异常成本列表展示数量上限。
export const COST_ANOMALY_LIMIT = 4;

// 仓库容量 TOP 榜单数量。
export const WAREHOUSE_TOP_COUNT = 10;
