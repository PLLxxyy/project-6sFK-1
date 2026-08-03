export interface StatusFilterOption<T extends string> {
  value: T;
  label: string;
  count: number;
}

interface StatusFilterBarProps<T extends string> {
  active: T | 'All';
  onChange: (value: T | 'All') => void;
  options: StatusFilterOption<T>[];
  total: number;
}

export function StatusFilterBar<T extends string>({ active, onChange, options, total }: StatusFilterBarProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      <FilterButton active={active === 'All'} label={`全部 ${total}`} onClick={() => onChange('All')} />
      {options.map((option) => (
        <FilterButton
          active={active === option.value}
          key={option.value}
          label={`${option.label} ${option.count}`}
          onClick={() => onChange(option.value)}
        />
      ))}
    </div>
  );
}

function FilterButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button className={`filter-button ${active ? 'is-active' : ''}`} onClick={onClick} type="button">
      {label}
    </button>
  );
}
