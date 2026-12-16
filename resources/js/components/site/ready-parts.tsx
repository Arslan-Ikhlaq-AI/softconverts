import { Link } from '@inertiajs/react';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { readyParts } from '@/data/industries';
import { show } from '@/routes/work';

/** Parts we have built before, for visitors from any other industry. */
export default function ReadyParts() {
    return (
        <section id="ready-parts" className="px-3 pb-5 sm:px-5">
            <div className="relative overflow-hidden rounded-[40px] bg-[linear-gradient(160deg,var(--site-deep-raised),var(--site-deep)_60%)] text-site-on-deep-muted">
                <div
                    aria-hidden
                    className="absolute -top-72 left-1/2 size-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--site-highlight)_16%,transparent),transparent)]"
                />
                <div className="relative mx-auto max-w-[1240px] px-5 py-20 sm:px-10 lg:py-28">
                    <Reveal className="mx-auto max-w-[760px] text-center">
                        <RisingTitle
                            className="site-title text-[clamp(2rem,4.2vw,3.4rem)] text-site-on-deep"
                            accentClassName="site-gold"
                            text="Parts we can *bring to yours*"
                        />
                        <p className="mx-auto mt-5 max-w-[600px] text-lg text-balance">
                            Most businesses need a few of these, whatever they
                            do. Each one is already in use in a project we
                            built.
                        </p>
                    </Reveal>
                    <Reveal className="mt-14 lg:mt-20">
                        <ul className="grid gap-px overflow-hidden rounded-site-card bg-site-deep-line ring-1 ring-site-deep-line sm:grid-cols-2 lg:grid-cols-4">
                            {readyParts.map(
                                (
                                    { icon: Icon, title, text, project },
                                    index,
                                ) => (
                                    <li
                                        key={title}
                                        className="site-part relative flex flex-col bg-site-deep p-7 lg:p-8"
                                        style={
                                            {
                                                '--i': index,
                                            } as React.CSSProperties
                                        }
                                    >
                                        <Icon
                                            aria-hidden
                                            strokeWidth={1.5}
                                            className="site-part-icon size-8 text-site-on-deep-accent"
                                        />
                                        <h3 className="mt-7 text-xl leading-tight font-semibold tracking-[-0.02em] text-site-on-deep">
                                            {title}
                                        </h3>
                                        <p className="mt-2.5 mb-6">{text}</p>
                                        <Link
                                            href={show(project.slug)}
                                            viewTransition
                                            className="mt-auto w-fit text-[15px] font-medium text-site-on-deep-accent underline decoration-site-on-deep-accent/40 underline-offset-4 transition-colors duration-300 hover:decoration-site-on-deep-accent"
                                        >
                                            {project.name}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
