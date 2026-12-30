import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import type { Project } from '@/data/site';
import { projects } from '@/data/site';
import { cn } from '@/lib/utils';
import { show } from '@/routes/work';

export const tints = [
    'color-mix(in srgb, var(--site-accent) 13%, var(--site-bg))',
    'color-mix(in srgb, var(--site-deep) 13%, var(--site-bg))',
    'color-mix(in srgb, var(--site-highlight) 24%, var(--site-bg))',
    'color-mix(in srgb, var(--site-accent) 13%, var(--site-bg))',
    'color-mix(in srgb, var(--site-deep) 13%, var(--site-bg))',
];

export function ProjectCard({
    project,
    tint,
    wide = false,
    flipped = false,
}: {
    project: Project;
    tint: string;
    wide?: boolean;
    /** Puts the picture of a wide card on the right. */
    flipped?: boolean;
}) {
    return (
        <Link
            href={show(project.slug)}
            data-cursor="view"
            viewTransition
            className={cn('group block', wide && 'lg:grid lg:grid-cols-12')}
        >
            <div
                style={{ background: tint }}
                className={cn(
                    'site-curtain overflow-hidden rounded-site-card p-5 sm:p-9',
                    wide && 'lg:col-span-8',
                    flipped && 'lg:order-last',
                )}
            >
                <div className="site-parallax">
                    <BrowserFrame
                        shot={project.cover}
                        url={project.url}
                        transitionName={`project-${project.slug}`}
                        className="transition-transform duration-1000 ease-site group-hover:scale-[1.03]"
                    />
                </div>
            </div>
            <div
                className={cn(
                    'pt-7',
                    wide && 'lg:col-span-4 lg:self-center lg:pt-0',
                    wide && (flipped ? 'lg:pr-12' : 'lg:pl-12'),
                )}
            >
                <p className="font-medium text-site-accent-text">
                    {project.name}
                </p>
                <h3 className="site-title mt-2 text-[clamp(1.5rem,2.6vw,2.2rem)]">
                    {project.headline}
                </h3>
                <p className="mt-3">{project.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                    {[project.industry, project.region].map((name) => (
                        <li
                            key={name}
                            className="rounded-full border border-site-line px-3.5 py-1 text-sm text-site-heading"
                        >
                            {name}
                        </li>
                    ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-site-heading">
                    View case study
                    <ArrowUpRight
                        aria-hidden
                        className="size-5 text-site-accent transition-transform duration-300 group-hover:rotate-45"
                    />
                </span>
            </div>
        </Link>
    );
}

export default function Work() {
    const featured = projects.slice(0, 3);
    const others = projects.slice(3);

    return (
        <section
            id="work"
            className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:py-32"
        >
            <Reveal className="max-w-[720px]">
                <RisingTitle
                    className="site-title text-[clamp(2rem,4.6vw,3.75rem)]"
                    text="Projects that are *at work today*"
                />
                <p className="mt-5 text-lg">
                    Three business systems and two client websites, all designed
                    and built by us.
                </p>
            </Reveal>

            <div className="mt-14 grid gap-16 lg:gap-24">
                {featured.map((project, index) => (
                    <Reveal key={project.slug}>
                        <ProjectCard
                            project={project}
                            tint={tints[index]}
                            flipped={index % 2 === 1}
                            wide
                        />
                    </Reveal>
                ))}
            </div>

            <div className="mt-16 grid gap-x-10 gap-y-16 lg:mt-24 lg:grid-cols-2">
                {others.map((project, index) => (
                    <Reveal
                        key={project.slug}
                        className={cn(index === 1 && 'lg:mt-28')}
                    >
                        <ProjectCard
                            project={project}
                            tint={tints[index + 3]}
                        />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
