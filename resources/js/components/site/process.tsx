import { useRef } from 'react';
import type { Trace } from '@/components/site/circuit';
import Circuit from '@/components/site/circuit';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { steps } from '@/data/site';
import { useScrollFrame } from '@/hooks/use-scroll-frame';

/** Lines from the right edge that lead down towards the steps. */
const traces: Trace[] = [
    {
        points: [
            [14, 3],
            [4, 3],
            [-2, 9],
            [-2, 15],
        ],
        end: 'dot',
    },
    {
        points: [
            [14, 5],
            [5, 5],
            [1, 9],
            [1, 13],
        ],
        end: 'dot',
    },
    {
        points: [
            [14, 8],
            [8, 8],
            [5, 11],
            [5, 15],
        ],
        end: 'dot',
    },
    {
        points: [
            [14, 11],
            [10, 11],
            [8, 13],
        ],
        end: 'dot',
    },
    {
        points: [
            [-4, 0],
            [-4, 3],
            [-7, 6],
            [-7, 8],
        ],
        end: 'dot',
    },
];

export default function Process() {
    const list = useRef<HTMLOListElement>(null);

    useScrollFrame(() => {
        const element = list.current;

        if (!element) {
            return;
        }

        const { top, height } = element.getBoundingClientRect();
        const view = window.innerHeight;
        const progress = (view * 0.82 - top) / (height + view * 0.14);

        element.style.setProperty(
            '--progress',
            Math.min(1, Math.max(0, progress)).toFixed(3),
        );
    });

    return (
        <section id="process" className="px-3 sm:px-5">
            <div className="relative overflow-hidden rounded-[40px] bg-[linear-gradient(160deg,var(--site-deep-raised),var(--site-deep)_60%)] text-site-on-deep-muted">
                <Circuit
                    traces={traces}
                    columns={28}
                    rows={17}
                    className="absolute top-0 right-0 [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_80%,transparent)] max-lg:hidden"
                />

                <div className="relative mx-auto max-w-[1240px] px-6 py-20 sm:px-10 lg:py-28">
                    <Reveal className="max-w-[560px]">
                        <RisingTitle
                            className="text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-site-on-deep"
                            text="You see progress at *every step*"
                            accentClassName="site-gold"
                        />
                        <p className="mt-5 text-lg">
                            The same four steps for a small website or a full
                            business system.
                        </p>
                        <PillLink
                            href="/contact"
                            variant="gold"
                            className="mt-8"
                        >
                            Start with step one
                        </PillLink>
                    </Reveal>

                    <ol
                        ref={list}
                        className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4"
                    >
                        {steps.map(({ title, text }, index) => (
                            <li
                                key={title}
                                className="site-step"
                                style={{ '--i': index } as React.CSSProperties}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="site-step-number grid size-11 shrink-0 place-items-center rounded-full text-lg font-semibold text-white">
                                        {index + 1}
                                    </span>
                                    <span className="h-px flex-1 bg-white/15">
                                        <span className="site-step-line block h-px bg-site-on-deep-line" />
                                    </span>
                                </div>
                                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-site-on-deep">
                                    {title}
                                </h3>
                                <p className="mt-2">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
