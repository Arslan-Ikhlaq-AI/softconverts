import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { serviceVisuals } from '@/components/site/service-visuals';
import { services } from '@/data/site';
import { useScrollFrame } from '@/hooks/use-scroll-frame';
import { cn } from '@/lib/utils';

/** Distance from the top of the window to the first pinned card. */
const PIN_TOP = 96;
/** Height of the strip each card keeps visible once the next one covers it. */
const STRIP = 46;
const GAP = 32;

/** Service cards that pin and stack on top of each other while scrolling. */
export default function ServicesStack() {
    const list = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useScrollFrame(() => {
        const slots = [...(list.current?.children ?? [])] as HTMLElement[];
        const boxes = slots.map((slot) => slot.getBoundingClientRect());
        let depth = 0;

        for (let index = slots.length - 1; index >= 0; index--) {
            const next = boxes[index + 1];
            const covered = next
                ? (boxes[index].bottom - next.top) /
                  (boxes[index].height - STRIP)
                : 0;
            const amount = Math.min(1, Math.max(0, covered));
            const card = slots[index].firstElementChild as HTMLElement;

            depth += amount;
            card.style.setProperty('--covered', amount.toFixed(3));
            card.style.setProperty('--depth', depth.toFixed(3));
        }

        const middle = window.innerHeight * 0.55;

        setActive(
            Math.max(
                0,
                boxes.findLastIndex((box) => box.top < middle),
            ),
        );
    });

    const scrollToCard = (index: number) => {
        const slots = [...(list.current?.children ?? [])] as HTMLElement[];
        const start =
            (list.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
        const before = slots
            .slice(0, index)
            .reduce((total, slot) => total + slot.offsetHeight + GAP, 0);

        window.scrollTo({ top: start + before - PIN_TOP - index * STRIP });
    };

    return (
        <section id="services" className="relative bg-site-soft pb-28 lg:pb-36">
            <svg
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                aria-hidden
                className="absolute inset-x-0 bottom-full h-[7vw] w-full translate-y-px"
            >
                <path
                    d="M0 100C420 -32 1020 -32 1440 100Z"
                    fill="var(--site-bg-soft)"
                />
            </svg>

            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
                <Reveal className="mx-auto max-w-[760px] pt-4 pb-14 text-center">
                    <RisingTitle
                        className="site-title text-[clamp(2rem,4.6vw,3.75rem)]"
                        text="One team, from *first plan* to first customer"
                    />
                    <p className="mt-5 text-lg">
                        Take the full service, or only the part you need.
                    </p>
                </Reveal>

                <div className="grid gap-8 lg:grid-cols-[170px_minmax(0,1fr)]">
                    <nav aria-label="Services" className="max-lg:hidden">
                        <ul className="sticky top-[34vh] grid auto-rows-[42px] gap-1.5">
                            <li
                                aria-hidden
                                className="absolute inset-x-0 top-0 h-[42px] rounded-full bg-white shadow-md transition-transform duration-700 ease-site"
                                style={{
                                    transform: `translateY(${active * 48}px)`,
                                }}
                            />
                            {services.map(({ id, label }, index) => (
                                <li key={id}>
                                    <button
                                        type="button"
                                        aria-current={index === active}
                                        onClick={() => scrollToCard(index)}
                                        className={cn(
                                            'relative flex h-full w-full cursor-pointer items-center gap-2.5 px-4 text-[15px] font-medium whitespace-nowrap transition-colors duration-500',
                                            index === active
                                                ? 'text-site-heading'
                                                : 'text-site-text hover:text-site-heading',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'size-2.5 rounded-full bg-site-accent transition-[scale,margin] duration-500 ease-site',
                                                index === active
                                                    ? ''
                                                    : '-ml-5 scale-0',
                                            )}
                                        />
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div ref={list} className="grid" style={{ gap: GAP }}>
                        {services.map((service, index) => {
                            const Visual = serviceVisuals[index];

                            return (
                                <div
                                    key={service.id}
                                    className="lg:sticky"
                                    style={{ top: PIN_TOP + index * STRIP }}
                                >
                                    <article
                                        className="site-stack-card relative overflow-hidden rounded-site-card shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]"
                                        style={{
                                            background: `var(--site-card-${index + 1})`,
                                            color: `var(--site-card-${index + 1}-text)`,
                                        }}
                                    >
                                        <div
                                            aria-hidden
                                            className="site-stack-bar absolute inset-x-0 top-0 flex h-[46px] items-center justify-between px-8 font-medium max-lg:hidden"
                                        >
                                            <span>{service.title}</span>
                                            <span className="font-semibold">
                                                {service.label}
                                            </span>
                                        </div>
                                        <div className="site-stack-body grid items-center gap-10 p-7 sm:p-10 lg:min-h-[480px] lg:grid-cols-[1.05fr_1fr] lg:p-12">
                                            <div>
                                                <p className="font-semibold opacity-85">
                                                    {service.label}
                                                </p>
                                                <h3 className="mt-3 text-[clamp(1.6rem,2.9vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance">
                                                    {service.title}
                                                </h3>
                                                <p className="mt-4 max-w-[440px] text-[17px] opacity-90">
                                                    {service.text}
                                                </p>
                                                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                                                    {service.points.map(
                                                        ({ title }) => (
                                                            <li
                                                                key={title}
                                                                className="flex items-center gap-2 font-medium"
                                                            >
                                                                <Check
                                                                    className="size-4"
                                                                    strokeWidth={
                                                                        3
                                                                    }
                                                                />
                                                                {title}
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                                <PillLink
                                                    href={`/contact?service=${service.id}`}
                                                    variant="light"
                                                    className="mt-8"
                                                >
                                                    {service.cta}
                                                </PillLink>
                                            </div>
                                            <div aria-hidden>
                                                <Reveal>
                                                    <Visual />
                                                </Reveal>
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
