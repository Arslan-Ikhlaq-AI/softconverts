import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/site/reveal';
import SectionTitle from '@/components/site/section-title';
import { industries } from '@/data/industries';

/** The industries we have built for, side by side in one panel. */
export default function IndustriesOverview() {
    return (
        <section
            id="industries"
            className="mx-auto max-w-[1320px] px-5 pt-12 pb-32 sm:px-8 lg:pt-20 lg:pb-48"
        >
            <SectionTitle
                label="Industries"
                title="Industries we have *built for*"
            />
            <Reveal className="mt-12 lg:mt-16" delay={100}>
                <ul className="grid gap-px overflow-hidden rounded-site-card bg-site-line ring-1 ring-site-line sm:grid-cols-2 lg:grid-cols-4">
                    {industries.map(({ id, label, icon: Icon, text }) => (
                        <li key={id}>
                            <Link
                                href={`/industries#${id}`}
                                className="group flex h-full flex-col bg-site p-7 transition-colors duration-300 hover:bg-site-soft focus-visible:-outline-offset-4 lg:p-8"
                            >
                                <span className="flex items-start justify-between">
                                    <span className="grid size-14 place-items-center rounded-2xl bg-site-deep text-site-on-deep-accent">
                                        <Icon
                                            aria-hidden
                                            strokeWidth={1.6}
                                            className="size-6"
                                        />
                                    </span>
                                    <ArrowUpRight
                                        aria-hidden
                                        className="size-5 text-site-accent transition-transform duration-300 group-hover:rotate-45"
                                    />
                                </span>
                                <h3 className="mt-8 text-[22px] leading-tight font-semibold tracking-[-0.025em] text-site-heading">
                                    {label}
                                </h3>
                                <p className="mt-3 text-[16px] leading-relaxed">
                                    {text}
                                </p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    );
}
