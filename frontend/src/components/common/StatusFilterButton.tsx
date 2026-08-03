interface StatusFilterButtonProps {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}

export function StatusFilterButton({ active, label, count, onClick }: StatusFilterButtonProps) {
  return (
    <button className={`filter-button ${active ? 'is-active' : ''}`} onClick={onClick} type="button">
      {label} {count}
    </button>
  );
}
