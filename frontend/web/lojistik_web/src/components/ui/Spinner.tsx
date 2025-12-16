import { Loader2 } from 'lucide-react';
import { cn } from '@/utils';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export function Spinner({ size = 'md', className, label }: SpinnerProps) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <Loader2 className={cn('animate-spin text-primary-600', sizes[size])} />
      {label && <span className="mt-2 text-sm text-gray-500">{label}</span>}
    </div>
  );
}

export interface FullPageSpinnerProps {
  label?: string;
}

export function FullPageSpinner({ label = 'Yükleniyor...' }: FullPageSpinnerProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-50">
      <Spinner size="lg" label={label} />
    </div>
  );
}

export interface OverlaySpinnerProps {
  label?: string;
}

export function OverlaySpinner({ label }: OverlaySpinnerProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-white/60 rounded-lg z-10">
      <Spinner size="md" label={label} />
    </div>
  );
}
