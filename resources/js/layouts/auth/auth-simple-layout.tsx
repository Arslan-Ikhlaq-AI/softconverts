import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import DarkBackdrop from '@/components/site/dark-backdrop';
import Logo from '@/components/site/logo';
import RisingTitle from '@/components/site/rising-title';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

/** Dark like the top of the website, whatever mode the admin panel is in. */
export default function AuthSimpleLayout({
    children,
    title = '',
    description,
}: AuthLayoutProps) {
    return (
        <div className="site dark relative flex min-h-svh flex-col items-center justify-center gap-8 bg-site-deep px-5 py-10 text-site-on-deep-muted">
            <DarkBackdrop className="bottom-0 rounded-none" />
            <div className="relative">
                <Logo full />
            </div>
            <main className="site-rise site-auth relative w-full max-w-[460px] rounded-site-card border border-site-deep-line bg-site-deep-raised p-6 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] sm:p-10">
                <div className="mb-8 text-center">
                    <RisingTitle
                        as="h1"
                        className="site-title text-[28px] text-site-on-deep"
                        accentClassName="site-gold"
                        text={title}
                    />
                    <p className="mt-2 text-[15px] text-balance">
                        {description}
                    </p>
                </div>
                {children}
            </main>
            <Link
                href={home()}
                className="relative flex items-center gap-2 text-[15px] font-medium transition-colors duration-300 hover:text-site-on-deep"
            >
                <ArrowLeft aria-hidden className="size-4" />
                Back to the website
            </Link>
        </div>
    );
}
