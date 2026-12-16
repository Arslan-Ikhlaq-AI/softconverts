import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    href: string;
    children: ReactNode;
    variant?: 'solid' | 'outline' | 'light' | 'gold' | 'ghost';
    size?: 'md' | 'sm';
    className?: string;
};

export default function PillLink({
    href,
    children,
    variant = 'solid',
    size = 'md',
    className,
}: Props) {
    const classes = cn(
        'site-btn',
        variant === 'outline' && 'site-btn-outline',
        variant === 'light' && 'site-btn-light',
        variant === 'gold' && 'site-btn-gold',
        variant === 'ghost' && 'site-btn-ghost',
        size === 'sm' && 'site-btn-sm',
        className,
    );
    const content = (
        <>
            {children}
            <ArrowUpRight aria-hidden />
        </>
    );

    if (href.startsWith('http')) {
        return (
            <a href={href} target="_blank" rel="noopener" className={classes}>
                {content}
            </a>
        );
    }

    if (href.includes('#')) {
        return (
            <a href={href} className={classes}>
                {content}
            </a>
        );
    }

    return (
        <Link href={href} className={classes} viewTransition>
            {content}
        </Link>
    );
}
