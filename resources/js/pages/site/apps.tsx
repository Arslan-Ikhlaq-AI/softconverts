import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import Contact from '@/components/site/contact';
import PageIntro from '@/components/site/page-intro';
import Reveal from '@/components/site/reveal';
import { tints } from '@/components/site/work';
import { apps } from '@/data/apps';
import { cn } from '@/lib/utils';
import { show } from '@/routes/apps';

export default function Apps() {
    return (
        <>
            <PageIntro
                page="Desktop apps"
                title="Software for *your own computer*"
                text="Install it once and work without the internet. Everything you record stays on your computer, and you can try each app before you decide."
            />
            <ul className="mx-auto grid max-w-[1320px] gap-16 px-5 py-20 sm:px-8 lg:gap-24 lg:py-28">
                {apps.map((app, index) => (
                    <li key={app.slug}>
                        <Reveal>
                            <Link
                                href={show(app.slug)}
                                viewTransition
                                className="group block lg:grid lg:grid-cols-12"
                            >
                                <div
                                    style={{
                                        background: tints[index % tints.length],
                                    }}
                                    className={cn(
                                        'overflow-hidden rounded-site-card p-5 sm:p-9 lg:col-span-8',
                                        index % 2 === 1 && 'lg:order-last',
                                    )}
                                >
                                    <BrowserFrame
                                        shot={app.cover}
                                        transitionName={`app-${app.slug}`}
                                        className="transition-transform duration-1000 ease-site group-hover:scale-[1.03]"
                                        eager={index === 0}
                                    />
                                </div>
                                <div
                                    className={cn(
                                        'pt-7 lg:col-span-4 lg:self-center lg:pt-0',
                                        index % 2 === 1
                                            ? 'lg:pr-12'
                                            : 'lg:pl-12',
                                    )}
                                >
                                    <p className="font-medium text-site-accent-text">
                                        {app.kind}
                                    </p>
                                    <h2 className="site-title mt-2 text-[clamp(1.8rem,3.2vw,2.75rem)]">
                                        {app.name}
                                    </h2>
                                    <p className="mt-3 text-lg">
                                        {app.summary}
                                    </p>
                                    <ul className="mt-5 flex flex-wrap gap-2">
                                        {[
                                            'Windows',
                                            'Ubuntu Linux',
                                            `${app.trial_days}-day free trial`,
                                        ].map((name) => (
                                            <li
                                                key={name}
                                                className="rounded-full border border-site-line px-3.5 py-1 text-sm text-site-heading"
                                            >
                                                {name}
                                            </li>
                                        ))}
                                    </ul>
                                    <span className="mt-6 inline-flex items-center gap-2 font-semibold text-site-heading">
                                        See details and download
                                        <ArrowUpRight
                                            aria-hidden
                                            className="size-5 text-site-accent transition-transform duration-300 group-hover:rotate-45"
                                        />
                                    </span>
                                </div>
                            </Link>
                        </Reveal>
                    </li>
                ))}
            </ul>
            <Contact />
        </>
    );
}
