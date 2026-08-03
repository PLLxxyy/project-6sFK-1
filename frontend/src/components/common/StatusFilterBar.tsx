// 分组筛选按钮栏。
// 运单状态（ShipmentMonitor）与车辆状态（FleetTracking）的筛选按钮共用同一组件，
// 保证两页的计数与标签口径一致：全部一枚 + 每个状态一枚，标签为「名称 数量」。

export type StatusFilterValue<T extends string> = T | 'All';

interface StatusFilterBarProps<T extends string> {
  // 状态枚举值列表（如 Object.values(ShipmentStatus)）。
  statuses: T[];
  // 状态 -> 中文标签映射。
  labels: Record<T, string>;
  // 计算某一状态的计数；用于生成按钮上的数量。
  countOf: (status: T) => number;
  // 全部项的计数。
  totalCount: number;
  // 当前选中的筛选值。
  active: StatusFilterValue<T>;
  // 切换筛选值。
  onChange: (value: StatusFilterValue<T>) => void;
  // 全部项的文案，默认「全部」。
  allLabel?: string;
}

function FilterButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button className={`filter-button ${active ? 'is-active' : ''}`} onClick={onClick} type="button">
      {label}
    </button>
  );
}

export function StatusFilterBar<T extends string>({
  statuses,
  labels,
  countOf,
  totalCount,
  active,
  onChange,
  allLabel = '全部',
}: StatusFilterBarProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      <FilterButton active={active === 'All'} label={`${allLabel} ${totalCount}`} onClick={() => onChange('All')} />
      {statuses.map((status) => (
        <FilterButton
          active={active === status}
          key={status}
          label={`${labels[status]} ${countOf(status)}`}
          onClick={() => onChange(status)}
        />
      ))}
    </div>
  );
}
