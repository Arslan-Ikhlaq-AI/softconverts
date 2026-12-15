import { useState } from 'react';
import Reveal from '@/components/site/reveal';
import SectionTitle from '@/components/site/section-title';
import type { PlatformGroup } from '@/data/expertise';
import { platformGroups, platforms } from '@/data/expertise';
import { cn } from '@/lib/utils';

const filters = [{ id: null, label: 'All' }, ...platformGroups];

/** Every platform as a pill. A filter lights up one group of them. */
export default function Platforms() {
    const [chosen, setChosen] = useState<PlatformGroup | null>(null);

    return (
        <section id="platforms" className="bg-site-soft py-24 lg:py-32">
            <div className="mx-auto max-w-[1120px] px-5 text-center sm:px-8">
                <SectionTitle
                    label="Platforms"
                    title="Built on tools you *already know*"
                    text="We build on these platforms and connect them to each other. If yours is not here, ask us."
                />
                <Reveal className="mt-10">
                    <div
                        role="group"
                        aria-label="Show platforms for"
                        className="flex flex-wrap justify-center gap-2"
                    >
                        {filters.map(({ id, label }) => (
                            <button
                                key={label}
                                type="button"
                                aria-pressed={id === chosen}
                                onClick={() => setChosen(id)}
                                className={cn(
                                    'cursor-pointer rounded-full border px-4.5 py-2 text-[15px] font-medium transition-colors duration-300',
                                    id === chosen
                                        ? 'border-site-heading bg-site-heading text-site'
                                        : 'border-site-line text-site-text hover:border-site-heading hover:text-site-heading',
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </Reveal>
                <Reveal delay={100}>
                    <ul className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
                        {platforms.map(({ name, group, logo }) => (
                            <li
                                key={name}
                                className={cn(
                                    'flex items-center gap-3 rounded-full bg-site py-2.5 pr-6 pl-3 font-medium text-site-heading shadow-[0_14px_34px_-18px_rgb(60_44_12/0.4)] transition-[opacity,translate,scale] duration-500 ease-site sm:gap-4 sm:py-3 sm:pr-7 sm:pl-3.5 sm:text-lg',
                                    chosen && chosen !== group
                                        ? 'scale-95 opacity-30'
                                        : 'hover:-translate-y-1',
                                )}
                            >
                                <span
                                    aria-hidden
                                    className="grid size-10 shrink-0 place-items-center sm:size-11"
                                >
                                    {logo ? (
                                        <img
                                            src={`/images/platforms/${logo}`}
                                            alt=""
                                            loading="lazy"
                                            className="size-8 object-contain sm:size-9"
                                        />
                                    ) : (
                                        <span className="grid size-full place-items-center rounded-full bg-site-deep text-site-on-deep-accent">
                                            {name[0]}
                                        </span>
                                    )}
                                </span>
                                {name}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
