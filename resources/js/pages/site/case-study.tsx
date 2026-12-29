import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import HowItWorks from '@/components/site/how-it-works';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { apps } from '@/data/apps';
import { projects } from '@/data/site';
import { show as showApp } from '@/routes/apps';
import { show } from '@/routes/work';

export default function CaseStudy({ slug }: { slug: string }) {
    const index = Math.max(
        0,
        projects.findIndex((project) => project.slug === slug),
    );
    const project = projects[index];
    const next = projects[(index + 1) % projects.length];
    const app = apps.find((app) => app.slug === project.slug);
    // Screens that the steps already show are not repeated below them
    const gallery = project.gallery.filter(
        ({ src }) => !project.steps?.some(({ shot }) => shot.src === src),
    );

    return (
        <article key={project.slug}>
            <PageIntro
                page={project.name}
                parent={{ label: 'Work', href: '/work' }}
                title={project.headline}
                text={project.summary}
                cover={
                    <BrowserFrame
                        shot={project.cover}
                        url={project.url}
                        transitionName={`project-${project.slug}`}
                        eager
                    />
                }
            >
                {app && (
                    <PillLink href={showApp(app.slug).url} variant="gold">
                        Try it free
                    </PillLink>
                )}
                {project.url && (
                    <PillLink href={project.url} variant="gold">
                        Visit website
                    </PillLink>
                )}
                {project.steps && (
                    <PillLink
                        href="#how-it-works"
                        variant={project.url || app ? 'ghost' : 'gold'}
                    >
                        See how it works
                    </PillLink>
                )}
                <PillLink href="/contact" variant="ghost">
                    Start a project
                </PillLink>
            </PageIntro>

            <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-2">
                <Reveal>
                    <h2 className="site-title text-3xl">The problem</h2>
                    <p className="mt-4 text-lg">{project.challenge}</p>
                </Reveal>
                <Reveal delay={100}>
                    <h2 className="site-title text-3xl">What we built</h2>
                    <p className="mt-4 text-lg">{project.solution}</p>
                </Reveal>
            </div>

            {project.steps && (
                <section
                    id="how-it-works"
                    className="mx-auto max-w-[1120px] px-5 pt-10 pb-20 sm:px-8 lg:pt-14 lg:pb-24"
                >
                    <RisingTitle
                        className="site-title mb-12 text-[clamp(2rem,4vw,3.25rem)]"
                        text="How it *works*"
                    />
                    <HowItWorks steps={project.steps} />
                </section>
            )}

            <section className="mt-10 bg-site-soft py-20 lg:py-28">
                <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
                    <dl className="grid gap-x-14 gap-y-10 md:grid-cols-2">
                        {project.features.map(({ title, text }) => (
                            <Reveal
                                key={title}
                                className="border-t-2 border-site-accent pt-5"
                            >
                                <dt className="text-xl font-semibold tracking-[-0.02em] text-site-heading">
                                    {title}
                                </dt>
                                <dd className="mt-2">{text}</dd>
                            </Reveal>
                        ))}
                    </dl>
                    {gallery.length > 0 && (
                        <div className="mt-16 grid gap-7 md:grid-cols-2">
                            {gallery.map((shot) => (
                                <Reveal key={shot.src}>
                                    <BrowserFrame shot={shot} />
                                </Reveal>
                            ))}
                        </div>
                    )}
                    <div className="mt-14 flex flex-wrap items-center gap-2.5">
                        <h2 className="mr-3 font-semibold text-site-heading">
                            At a glance
                        </h2>
                        {[
                            project.industry,
                            project.region,
                            project.languages,
                        ].map(
                            (name) =>
                                name && (
                                    <span
                                        key={name}
                                        className="rounded-full bg-white px-4 py-1.5 text-site-heading"
                                    >
                                        {name}
                                    </span>
                                ),
                        )}
                    </div>
                </div>
            </section>

            <Link
                href={show(next.slug)}
                data-cursor="view"
                viewTransition
                className="group block py-20 text-center lg:py-28"
            >
                <span className="font-medium">Next project</span>
                <span className="site-title mt-2 flex items-center justify-center gap-4 text-[clamp(2.2rem,6vw,4.5rem)] transition-colors group-hover:text-site-accent">
                    {next.name}
                    <ArrowUpRight
                        aria-hidden
                        className="size-[0.8em] text-site-accent transition-transform duration-300 group-hover:rotate-45"
                    />
                </span>
            </Link>
        </article>
    );
}
