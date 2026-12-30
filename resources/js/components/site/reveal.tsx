import type { ReactNode } from 'react';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

type Props = { children: ReactNode; className?: string; delay?: number };

export default function Reveal({ children, className, delay = 0 }: Props) {
    const [ref, shown] = useInView<HTMLDivElement>();

    return (
        <div
            ref={ref}
            data-shown={shown}
            style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
            className={cn('site-reveal', className)}
        >
            {children}
        </div>
    );
}
