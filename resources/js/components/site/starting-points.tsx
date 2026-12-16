import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import BrowserFrame from '@/components/site/browser-frame';
import Reveal from '@/components/site/reveal';
import SectionTitle from '@/components/site/section-title';
import { startingPoints } from '@/data/site';
import { cn } from '@/lib/utils';
import { show } from '@/routes/work';

/** What we do about a problem, and the project where it already works. */
function Answer({
    point,
    onPanel = false,
}: {
    point: (typeof startingPoints)[number];
    /** In the dark panel, above a picture of the project. */
    onPanel?: boolean;
}) {
    return (
        <div className={cn(onPanel && 'p-9 pb-10 xl:p-11')}>
            <h3
                className={cn(
                    'font-semibold tracking-[-0.03em]',
                    onPanel
                        ? 'site-answer-line text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.15] text-site-on-deep'
                        : 'text-lg text-site-heading',
                )}
            >
                {point.answer}
            </h3>
            <p
                className={cn(
                    'mt-3',
                    onPanel && 'site-answer-line max-w-[520px] text-[17px]',
                )}
            >
                {point.text}
            </p>
            <Link
                href={show(point.project.slug)}
                viewTransition
                className={cn(
                    'group/link mt-5 inline-flex items-center gap-2 font-semibold',
                    onPanel
                        ? 'site-answer-line text-site-on-deep-accent'
                        : 'text-site-heading',
                )}
            >
                See it in {point.project.name}
                <ArrowUpRight
                    aria-hidden
                    className="size-5 transition-transform duration-300 group-hover/link:rotate-45"
                />
            </Link>
        </div>
    );
}

/**
 * Everyday problems to pick from. The answer opens in the panel beside them,
 * or under the problem itself on a small screen.
 */
export default function StartingPoints() {
    const [active, setActive] = useState(0);
    const current = startingPoints[active];

    return (
        <section
            id="starting-points"
            className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 lg:pb-32"
        >
            <SectionTitle
                label="Where to start"
                title="Which of these *sounds familiar?*"
                text="Pick the one closest to your working day. Each answer is already in use in a project we built."
            />
            <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-7">
                <Reveal>
                    <ul className="grid h-full gap-3">
                        {startingPoints.map((point, index) => {
                            const open = index === active;

                            return (
                                <li key={point.problem} className="grid">
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        onClick={() => setActive(index)}
                                        className={cn(
                                            'relative flex cursor-pointer items-center justify-between gap-5 overflow-hidden rounded-[24px] px-6 py-4.5 text-left text-lg leading-snug font-medium text-site-heading transition-colors duration-500 max-lg:z-10',
                                            open
                                                ? 'bg-[color-mix(in_srgb,var(--site-highlight)_22%,var(--site-bg))]'
                                                : 'bg-site-soft hover:bg-[color-mix(in_srgb,var(--site-highlight)_9%,var(--site-bg-soft))]',
                                        )}
                                    >
                                        {open && (
                                            <span
                                                aria-hidden
                                                className="site-answer-mark absolute inset-y-4 left-0 w-1 rounded-r-full bg-site-accent"
                                            />
                                        )}
                                        {point.problem}
                                        <ArrowUpRight
                                            aria-hidden
                                            className={cn(
                                                'size-5 shrink-0 text-site-accent transition-transform duration-500 ease-site',
                                                open &&
                                                    'rotate-90 lg:rotate-45',
                                            )}
                                        />
                                    </button>
                                    <div
                                        data-open={open}
                                        className="site-answer-fold lg:hidden"
                                    >
                                        <div>
                                            <div className="px-6 pt-4 pb-5">
                                                <Answer point={point} />
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Reveal>

                <Reveal delay={100} className="max-lg:hidden">
                    <div
                        aria-live="polite"
                        className="relative h-[600px] overflow-hidden rounded-site-card bg-[linear-gradient(150deg,#2b2823,var(--site-deep)_60%)] text-site-on-deep-muted"
                    >
                        <span
                            key={`light-${active}`}
                            aria-hidden
                            className="site-answer-light absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-site-highlight to-transparent"
                        />
                        <div key={active}>
                            <Answer point={current} onPanel />
                            <div className="site-answer-picture ml-9 w-full xl:ml-11">
                                <BrowserFrame
                                    shot={current.shot}
                                    url={current.project.url}
                                />
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
