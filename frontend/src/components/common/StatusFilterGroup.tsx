import { StatusFilterButton } from './StatusFilterButton';

interface StatusFilterGroupProps<T extends string> {
  statuses: readonly T[];
  labels: Record<T, string>;
  items: { status: T }[];
  active: T | 'All';
  allLabel?: string;
  onChange: (value: T | 'All') => void;
}

export function StatusFilterGroup<T extends string>({
  statuses,
  labels,
  items,
  active,
  allLabel = '全部',
  onChange,
}: StatusFilterGroupProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusFilterButton active={active === 'All'} label={allLabel} count={items.length} onClick={() => onChange('All')} />
      {statuses.map((status) => (
        <StatusFilterButton
          active={active === status}
          key={status}
          label={labels[status]}
          count={items.filter((item) => item.status === status).length}
          onClick={() => onChange(status)}
        />
      ))}
    </div>
  );
}
