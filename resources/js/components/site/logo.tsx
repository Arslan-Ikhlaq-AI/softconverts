import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';

/** The logo for dark backgrounds. `full` adds the line under the name. */
export default function Logo({ full = false }: { full?: boolean }) {
    return (
        <Link
            href={home()}
            viewTransition
            className="flex w-fit items-center gap-3 text-site-on-deep"
        >
            <AppLogoIcon
                aria-hidden
                className={`site-logo shrink-0 overflow-visible ${full ? 'size-14' : 'size-10'}`}
                style={
                    {
                        '--logo-first': 'var(--site-on-deep-accent)',
                    } as React.CSSProperties
                }
            />
            <span className="grid gap-1.5">
                <span
                    className={`leading-none font-semibold tracking-[-0.035em] ${full ? 'text-[29px]' : 'text-[23px]'}`}
                >
                    Soft
                    <span className="text-site-on-deep-accent">Converts</span>
                </span>
                {full && (
                    <span className="text-[10.5px] leading-none font-medium tracking-[0.3em] text-site-on-deep-muted uppercase">
                        Software solutions
                    </span>
                )}
            </span>
        </Link>
    );
}
