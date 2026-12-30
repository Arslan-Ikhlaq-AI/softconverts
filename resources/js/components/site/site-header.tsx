import { Link, usePage } from '@inertiajs/react';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import {
    ArrowRight,
    ChevronDown,
    CircleUserRound,
    Menu,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import Logo from '@/components/site/logo';
import PillLink from '@/components/site/pill-link';
import { expertise } from '@/data/expertise';
import { industries } from '@/data/industries';
import { products, services } from '@/data/site';
import { cn } from '@/lib/utils';

const panelLink =
    'group/link rounded-2xl outline-offset-0 transition-colors duration-300 hover:bg-white/8';

/** A line at the foot of a panel that leads to the full page or section. */
function PanelFooter({ href, children }: { href: string; children: string }) {
    return (
        <NavigationMenu.Link asChild>
            <a
                href={href}
                className="group/link mt-2 flex items-center justify-between rounded-2xl bg-white/5 px-5 py-3.5 text-[15px] font-medium text-site-on-deep transition-colors duration-300 hover:bg-white/10"
            >
                {children}
                <ArrowRight
                    aria-hidden
                    className="size-4 text-site-on-deep-accent transition-transform duration-300 group-hover/link:translate-x-1"
                />
            </a>
        </NavigationMenu.Link>
    );
}

function ProductsPanel() {
    return (
        <div className="w-[960px] p-3">
            <ul className="grid grid-cols-4 gap-2">
                {products.map(({ id, name, kind, shot }) => (
                    <li key={id}>
                        <NavigationMenu.Link asChild>
                            <a
                                href={`/products#${id}`}
                                className={cn(panelLink, 'block p-3')}
                            >
                                <img
                                    src={shot.src}
                                    alt=""
                                    className="aspect-[1.8] w-full rounded-xl object-cover object-top-left"
                                />
                                <span className="mt-3.5 block font-semibold text-site-on-deep">
                                    {name}
                                </span>
                                <span className="block text-sm leading-snug text-site-on-deep-muted">
                                    {kind}
                                </span>
                            </a>
                        </NavigationMenu.Link>
                    </li>
                ))}
            </ul>
            <PanelFooter href="/products">See all products</PanelFooter>
        </div>
    );
}

/** A panel of links that each have an icon, a name and one line of text. */
function IconPanel({
    page,
    links,
    footer,
}: {
    /** The page that has a section for each link. */
    page: string;
    links: { id: string; label: string; icon: LucideIcon; title: string }[];
    footer: string;
}) {
    return (
        <div className="w-[600px] p-3">
            <ul className="grid grid-cols-2 gap-2">
                {links.map(({ id, label, icon: Icon, title }) => (
                    <li key={id}>
                        <NavigationMenu.Link asChild>
                            <a
                                href={`${page}#${id}`}
                                className={cn(
                                    panelLink,
                                    'flex h-full gap-4 p-4',
                                )}
                            >
                                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-site-deep-line text-site-on-deep-accent transition-colors duration-300 group-hover/link:bg-site-highlight group-hover/link:text-site-heading">
                                    <Icon
                                        aria-hidden
                                        strokeWidth={1.7}
                                        className="size-5"
                                    />
                                </span>
                                <span>
                                    <span className="block font-semibold text-site-on-deep">
                                        {label}
                                    </span>
                                    <span className="mt-0.5 block text-sm leading-snug text-site-on-deep-muted">
                                        {title}
                                    </span>
                                </span>
                            </a>
                        </NavigationMenu.Link>
                    </li>
                ))}
            </ul>
            <PanelFooter href={page}>{footer}</PanelFooter>
        </div>
    );
}

type MenuItem = { label: string; href: string; panel?: ReactNode };

const items: MenuItem[] = [
    { label: 'Products', href: '/products', panel: <ProductsPanel /> },
    { label: 'Desktop apps', href: '/apps' },
    {
        label: 'Services',
        href: '/services',
        panel: (
            <IconPanel
                page="/services"
                links={services}
                footer="See all services"
            />
        ),
    },
    {
        label: 'Expertise',
        href: '/expertise',
        panel: (
            <IconPanel
                page="/expertise"
                links={expertise}
                footer="See all expertise"
            />
        ),
    },
    {
        label: 'Industries',
        href: '/industries',
        panel: (
            <IconPanel
                page="/industries"
                links={industries}
                footer="See all industries"
            />
        ),
    },
    { label: 'Contact', href: '/contact' },
];

/** The menu item for this page, also for the pages below it. */
function useCurrentItem() {
    const path = usePage().url.split(/[?#]/)[0];

    return items.find(
        ({ href }) => path === href || path.startsWith(`${href}/`),
    )?.label;
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const [highlight, setHighlight] = useState({
        left: 0,
        width: 0,
        shown: false,
    });
    const current = useCurrentItem();
    const account = usePage().props.auth.user
        ? { label: 'My account', href: '/account' }
        : { label: 'Log in', href: '/login' };

    const highlightItem = ({ currentTarget }: { currentTarget: HTMLElement }) =>
        setHighlight({
            left: currentTarget.offsetLeft,
            width: currentTarget.offsetWidth,
            shown: true,
        });
    const hideHighlight = () => setHighlight({ ...highlight, shown: false });

    const itemClass = (label: string) =>
        cn(
            'relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors duration-300 hover:text-site-on-deep data-[state=open]:text-site-on-deep xl:px-3.5',
            label === current ? 'text-site-on-deep' : 'text-site-on-deep-muted',
        );

    const currentMark = (label: string) =>
        label === current && (
            <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-site-highlight" />
        );

    return (
        <header className="fixed inset-x-0 top-3 z-50 px-3 [view-transition-name:site-header] sm:top-4 sm:px-5">
            <div className="mx-auto max-w-[1280px]">
                <div className="relative flex h-[68px] items-center justify-between rounded-full border border-site-deep-line bg-site-deep pr-3 pl-5 shadow-[0_18px_50px_-22px_rgb(0_0_0/0.65)] sm:pl-6">
                    <Logo />

                    <NavigationMenu.Root
                        aria-label="Main"
                        delayDuration={80}
                        className="max-lg:hidden"
                    >
                        <NavigationMenu.List
                            className="relative flex items-center"
                            onPointerLeave={hideHighlight}
                            onBlur={hideHighlight}
                        >
                            <li
                                aria-hidden
                                className="absolute inset-y-0 left-0 rounded-full bg-white/10 transition-[translate,width,opacity] duration-400 ease-site"
                                style={{
                                    translate: `${highlight.left}px`,
                                    width: highlight.width,
                                    opacity: highlight.shown ? 1 : 0,
                                }}
                            />
                            {items.map(({ label, href, panel }) => (
                                <NavigationMenu.Item
                                    key={label}
                                    onPointerEnter={highlightItem}
                                    onFocus={highlightItem}
                                >
                                    {panel ? (
                                        <>
                                            <NavigationMenu.Trigger
                                                className={cn(
                                                    itemClass(label),
                                                    'group/trigger',
                                                )}
                                            >
                                                {label}
                                                <ChevronDown
                                                    aria-hidden
                                                    className="size-3.5 transition-transform duration-300 group-data-[state=open]/trigger:rotate-180"
                                                />
                                                {currentMark(label)}
                                            </NavigationMenu.Trigger>
                                            <NavigationMenu.Content className="absolute top-0 left-0 duration-300 data-[motion=from-end]:animate-in data-[motion=from-end]:slide-in-from-right-24 data-[motion=from-start]:animate-in data-[motion=from-start]:slide-in-from-left-24 data-[motion=to-end]:animate-out data-[motion=to-end]:slide-out-to-right-24 data-[motion=to-start]:animate-out data-[motion=to-start]:slide-out-to-left-24 data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out">
                                                {panel}
                                            </NavigationMenu.Content>
                                        </>
                                    ) : (
                                        <NavigationMenu.Link
                                            asChild
                                            active={label === current}
                                        >
                                            <Link
                                                href={href}
                                                viewTransition
                                                className={itemClass(label)}
                                            >
                                                {label}
                                                {currentMark(label)}
                                            </Link>
                                        </NavigationMenu.Link>
                                    )}
                                </NavigationMenu.Item>
                            ))}
                        </NavigationMenu.List>

                        <div className="absolute inset-x-0 top-full flex justify-center pt-3">
                            <NavigationMenu.Viewport className="relative h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) origin-top overflow-hidden rounded-[28px] border border-site-deep-line bg-site-deep shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] transition-[width,height] duration-300 ease-site data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-97 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-97" />
                        </div>
                    </NavigationMenu.Root>

                    <div className="flex items-center gap-2">
                        <Link
                            href={account.href}
                            aria-label={account.label}
                            title={account.label}
                            className="grid size-11 place-items-center rounded-full text-site-on-deep-muted transition-colors duration-300 hover:bg-white/10 hover:text-site-on-deep"
                        >
                            <CircleUserRound aria-hidden className="size-6" />
                        </Link>
                        <PillLink
                            href="/contact"
                            size="sm"
                            variant="gold"
                            className="max-sm:hidden lg:max-xl:hidden"
                        >
                            Start a project
                        </PillLink>
                        <button
                            type="button"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            onClick={() => setOpen(!open)}
                            className="grid size-11 place-items-center rounded-full bg-white/10 text-site-on-deep lg:hidden"
                        >
                            {open ? (
                                <X className="size-5" />
                            ) : (
                                <Menu className="size-5" />
                            )}
                        </button>
                    </div>
                </div>

                {open && (
                    <nav
                        id="mobile-menu"
                        aria-label="Mobile"
                        className="mt-2 animate-in rounded-[28px] border border-site-deep-line bg-site-deep p-3 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] duration-300 fade-in slide-in-from-top-2 lg:hidden"
                    >
                        {items.map(({ label, href }) => (
                            <a
                                key={label}
                                href={href}
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-between border-b border-site-deep-line px-4 py-3.5 text-lg font-medium text-site-on-deep"
                            >
                                {label}
                                <ArrowRight
                                    aria-hidden
                                    className="size-4 text-site-on-deep-accent"
                                />
                            </a>
                        ))}
                        <a
                            href="/contact"
                            onClick={() => setOpen(false)}
                            className="site-btn site-btn-gold mt-3 w-full"
                        >
                            Start a project
                            <ArrowRight aria-hidden />
                        </a>
                    </nav>
                )}
            </div>
        </header>
    );
}
