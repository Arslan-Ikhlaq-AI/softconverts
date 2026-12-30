import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import DarkBackdrop from '@/components/site/dark-backdrop';
import RisingTitle from '@/components/site/rising-title';
import { home } from '@/routes';

type Props = {
    /** The name of this page, last in the breadcrumb. */
    page: string;
    parent?: { label: string; href: string };
    /** Wrap words in *asterisks* to give them the accent colour. */
    title: string;
    text: string;
    /** Buttons under the text. */
    children?: ReactNode;
    /** A large image that hangs over the lower edge of the dark area. */
    cover?: ReactNode;
};

const dot = <span className="size-1 rounded-full bg-site-on-deep-accent" />;

/** The dark top of an inner page. */
export default function PageIntro({
    page,
    parent,
    title,
    text,
    children,
    cover,
}: Props) {
    return (
        <header className="relative overflow-x-clip pt-36 text-center text-site-on-deep-muted lg:pt-40">
            <DarkBackdrop
                className={cover ? 'bottom-[min(24vw,290px)]' : 'bottom-0'}
            />
            <div className="relative mx-auto max-w-[860px] px-5 sm:px-8">
                <nav
                    aria-label="Breadcrumb"
                    className="site-rise inline-flex items-center gap-3 text-[15px] font-medium"
                >
                    <Link
                        href={home()}
                        className="transition-colors hover:text-site-on-deep"
                    >
                        Home
                    </Link>
                    {dot}
                    {parent && (
                        <>
                            <a
                                href={parent.href}
                                className="transition-colors hover:text-site-on-deep"
                            >
                                {parent.label}
                            </a>
                            {dot}
                        </>
                    )}
                    <span aria-current="page" className="text-site-on-deep">
                        {page}
                    </span>
                </nav>
                <RisingTitle
                    as="h1"
                    className="site-title mt-6 text-[clamp(2.3rem,5.4vw,4.25rem)] text-site-on-deep"
                    accentClassName="site-gold"
                    text={title}
                />
                <p className="site-rise mx-auto mt-6 max-w-[640px] text-lg text-balance">
                    {text}
                </p>
                {children && (
                    <div className="site-rise mt-8 flex flex-wrap justify-center gap-3">
                        {children}
                    </div>
                )}
            </div>
            {cover ? (
                <div className="relative mx-auto mt-14 max-w-[1120px] px-5 sm:px-8">
                    {cover}
                </div>
            ) : (
                <div className="h-20 lg:h-28" />
            )}
        </header>
    );
}
