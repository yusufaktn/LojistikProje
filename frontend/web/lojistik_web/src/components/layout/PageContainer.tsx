import type { ReactNode } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Header } from './Header';
import { cn } from '@/utils';

interface LayoutContext {
  onMenuClick: () => void;
}

interface PageContainerProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function PageContainer({
  title,
  subtitle,
  children,
  className,
  fullWidth = false,
}: PageContainerProps) {
  const { onMenuClick } = useOutletContext<LayoutContext>();

  return (
    <div className="min-h-screen flex flex-col">
      <Header title={title} subtitle={subtitle} onMenuClick={onMenuClick} />
      <main
        className={cn(
          'flex-1 p-4 lg:p-6',
          !fullWidth && 'max-w-7xl mx-auto w-full',
          className
        )}
      >
        {children}
      </main>
    </div>
  );
}
