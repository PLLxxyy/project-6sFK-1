import { AlertTriangle, ChevronRight, Info, ShieldAlert } from 'lucide-react';
import { ReactNode } from 'react';

interface AlertBannerProps {
  title: string;
  message: string;
  tone?: 'warning' | 'danger' | 'info';
  action?: ReactNode;
  onClick?: () => void;
}

const toneMap = {
  warning: {
    className: 'border-amber-300/70 bg-amber-50 text-amber-950 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-100',
    icon: AlertTriangle,
  },
  danger: {
    className: 'border-red-300/70 bg-red-50 text-red-950 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-100',
    icon: ShieldAlert,
  },
  info: {
    className: 'border-blue-300/70 bg-blue-50 text-blue-950 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-100',
    icon: Info,
  },
};

export function AlertBanner({ title, message, tone = 'warning', action, onClick }: AlertBannerProps) {
  const Icon = toneMap[tone].icon;
  const isInteractive = typeof onClick === 'function';

  const content = (
    <>
      <div className="flex min-w-0 gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-sm leading-6 opacity-85">{message}</p>
        </div>
      </div>
      {isInteractive ? (
        <ChevronRight className="h-5 w-5 shrink-0 self-center opacity-60" />
      ) : action ? (
        <div className="shrink-0">{action}</div>
      ) : null}
    </>
  );

  if (isInteractive) {
    return (
      <button
        className={`flex w-full items-start justify-between gap-4 rounded-lg border p-4 text-left transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${toneMap[tone].className}`}
        onClick={onClick}
        type="button"
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`flex items-start justify-between gap-4 rounded-lg border p-4 ${toneMap[tone].className}`}>
      {content}
    </div>
  );
}
