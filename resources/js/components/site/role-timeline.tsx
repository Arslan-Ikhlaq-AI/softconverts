import { useRef } from 'react';
import SectionTitle from '@/components/site/section-title';
import { steps } from '@/data/site';
import { useScrollFrame } from '@/hooks/use-scroll-frame';

/** What we do, what we need and what you get, along a line that fills. */
export default function RoleTimeline() {
    const list = useRef<HTMLOListElement>(null);

    useScrollFrame(() => {
        const element = list.current;

        if (!element) {
            return;
        }

        const { top, height } = element.getBoundingClientRect();
        const progress = (window.innerHeight * 0.66 - top) / height;

        element.style.setProperty(
            '--progress',
            Math.min(1, Math.max(0, progress)).toFixed(3),
        );
    });

    return (
        <section
            id="how-a-project-runs"
            className="mx-auto max-w-[1120px] px-5 pb-24 sm:px-8 lg:pb-36"
        >
            <SectionTitle
                label="How a project runs"
                title="Who does *what, and when*"
                text="Good software needs something from both sides. This is our part at each step, and yours."
            />
            <ol
                ref={list}
                className="relative mt-14 grid gap-12 lg:mt-20 lg:gap-16"
            >
                <li
                    aria-hidden
                    className="absolute top-2 bottom-2 left-[21px] w-0.5 rounded-full bg-site-line"
                >
                    <span className="site-timeline-line block size-full rounded-full bg-site-accent" />
                </li>
                {steps.map(({ title, text, needs, result }, index) => (
                    <li
                        key={title}
                        className="site-timeline-step relative grid grid-cols-[44px_1fr] gap-x-6 sm:gap-x-9"
                        style={{ '--i': index } as React.CSSProperties}
                    >
                        <span
                            aria-hidden
                            className="site-timeline-number grid size-11 place-items-center rounded-full text-lg font-semibold"
                        >
                            {index + 1}
                        </span>
                        <div className="site-timeline-text grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.25fr]">
                            <div>
                                <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em] text-site-heading">
                                    {title}
                                </h3>
                                <p className="mt-2 text-lg">{text}</p>
                            </div>
                            <dl className="grid content-start rounded-[24px] bg-site-soft px-6 sm:px-7">
                                <div className="grid gap-x-6 py-4.5 sm:grid-cols-[160px_1fr]">
                                    <dt>We need from you</dt>
                                    <dd className="font-medium text-site-heading">
                                        {needs}
                                    </dd>
                                </div>
                                <div className="grid gap-x-6 border-t border-site-line py-4.5 sm:grid-cols-[160px_1fr]">
                                    <dt className="text-site-accent-text">
                                        You get
                                    </dt>
                                    <dd className="font-medium text-site-heading">
                                        {result}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
