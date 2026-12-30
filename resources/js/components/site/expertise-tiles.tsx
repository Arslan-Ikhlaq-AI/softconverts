import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { expertiseVisuals } from '@/components/site/expertise-visuals';
import Reveal from '@/components/site/reveal';
import { expertise } from '@/data/expertise';

/**
 * A tile for each area of expertise. With a mouse, the picture gives way to
 * the details on hover or focus. On a touch screen both are always shown.
 */
export default function ExpertiseTiles() {
    return (
        <section aria-label="What we do" className="relative -mt-10 pt-10">
            <div
                aria-hidden
                className="absolute inset-0 bg-(image:--site-dawn)"
            />
            <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(60%_34%_at_0%_46%,color-mix(in_srgb,var(--site-highlight)_38%,transparent),transparent),radial-gradient(50%_30%_at_100%_62%,color-mix(in_srgb,#fff_55%,transparent),transparent)]"
            />
            <div className="relative mx-auto grid max-w-[1320px] gap-4 px-3 pb-24 sm:px-8 md:grid-cols-2 lg:grid-cols-3 lg:pb-32">
                {expertise.map(({ id, label, text, skills, cta }, index) => {
                    const Visual = expertiseVisuals[index];

                    return (
                        <Reveal
                            key={id}
                            delay={(index % 3) * 90}
                            className="grid"
                        >
                            <article id={id} className="site-tile">
                                <div aria-hidden className="site-tile-picture">
                                    <Visual />
                                </div>
                                <div className="site-tile-text">
                                    <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-site-on-deep lg:text-[32px]">
                                        {label}
                                    </h2>
                                    <div className="site-tile-more">
                                        <div>
                                            <p className="pt-3 text-site-on-deep/85">
                                                {text}
                                            </p>
                                            <ul className="mt-5 flex flex-wrap gap-2">
                                                {skills.map((skill) => (
                                                    <li
                                                        key={skill}
                                                        className="rounded-full border border-white/18 bg-white/8 px-3.5 py-1 text-[15px] font-medium text-site-on-deep"
                                                    >
                                                        {skill}
                                                    </li>
                                                ))}
                                            </ul>
                                            <Link
                                                href={cta.href}
                                                viewTransition
                                                className="group/link mt-6 inline-flex items-center gap-2 font-semibold text-site-on-deep-accent"
                                            >
                                                {cta.label}
                                                <ArrowUpRight
                                                    aria-hidden
                                                    className="size-5 transition-transform duration-300 group-hover/link:rotate-45"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
