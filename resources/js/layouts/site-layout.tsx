import type { ReactNode } from 'react';
import Cursor from '@/components/site/cursor';
import PageMeta from '@/components/site/page-meta';
import SiteFooter from '@/components/site/site-footer';
import SiteHeader from '@/components/site/site-header';

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="site">
            <PageMeta />
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2"
            >
                Skip to content
            </a>
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
            <Cursor />
        </div>
    );
}
