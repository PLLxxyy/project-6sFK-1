interface StatusFilterGroupProps<T extends string> {
  items: ReadonlyArray<{ status: T }>;
  statuses: ReadonlyArray<T>;
  labels: Record<T, string>;
  active: T | 'All';
  onChange: (value: T | 'All') => void;
  allLabel?: string;
}

export function StatusFilterGroup<T extends string>({
  items,
  statuses,
  labels,
  active,
  onChange,
  allLabel = '全部',
}: StatusFilterGroupProps<T>) {
  const totalCount = items.length;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        className={`filter-button ${active === 'All' ? 'is-active' : ''}`}
        onClick={() => onChange('All')}
        type="button"
      >
        {`${allLabel} ${totalCount}`}
      </button>
      {statuses.map((status) => {
        const count = items.filter((item) => item.status === status).length;
        return (
          <button
            className={`filter-button ${active === status ? 'is-active' : ''}`}
            key={status}
            onClick={() => onChange(status)}
            type="button"
          >
            {`${labels[status]} ${count}`}
          </button>
        );
      })}
    </div>
  );
}
