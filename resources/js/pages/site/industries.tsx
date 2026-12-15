import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import Contact from '@/components/site/contact';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { industries } from '@/data/industries';
import { show } from '@/routes/work';

export default function Industries() {
    return (
        <>
            <Head title="Industries">
                <meta
                    head-key="description"
                    name="description"
                    content="Software and websites for staff accommodation, real estate, food supply and healthcare companies, each with a project you can look at."
                />
            </Head>
            <PageIntro
                page="Industries"
                title="Built around how *your day works*"
                text="We have built for these four industries, and each one comes with a project you can look at. If yours is not here yet, tell us how you work today."
            >
                <PillLink href="/contact" variant="gold">
                    Tell us about yours
                </PillLink>
                <PillLink href="/services" variant="ghost">
                    See our services
                </PillLink>
            </PageIntro>

            <div className="mx-auto grid max-w-[1320px] gap-6 px-3 py-20 sm:px-8 lg:gap-8 lg:py-28">
                {industries.map(
                    ({
                        id,
                        label,
                        icon: Icon,
                        title,
                        text,
                        changes,
                        project,
                    }) => (
                        <section key={id} id={id}>
                            <Reveal className="grid items-center gap-10 rounded-site-card bg-site-soft p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:p-14">
                                <div className="flex flex-col items-start">
                                    <p className="flex items-center gap-4 font-medium text-site-accent-text">
                                        <span className="grid size-14 place-items-center rounded-2xl bg-site-deep text-site-on-deep-accent">
                                            <Icon
                                                aria-hidden
                                                strokeWidth={1.6}
                                                className="size-6"
                                            />
                                        </span>
                                        {label}
                                    </p>
                                    <RisingTitle
                                        className="site-title mt-7 text-[clamp(1.8rem,3.2vw,2.75rem)]"
                                        text={title}
                                    />
                                    <p className="mt-4 text-lg">{text}</p>
                                    <ul className="mt-7 w-full">
                                        {changes.map(({ before, after }) => (
                                            <li
                                                key={before}
                                                className="flex gap-4 border-t border-site-line py-4"
                                            >
                                                <Check
                                                    aria-hidden
                                                    strokeWidth={3}
                                                    className="mt-1.5 size-4 shrink-0 text-site-accent"
                                                />
                                                <div>
                                                    <p>
                                                        <span className="sr-only">
                                                            Before:{' '}
                                                        </span>
                                                        {before}
                                                    </p>
                                                    <p className="font-semibold text-site-heading">
                                                        <span className="sr-only">
                                                            With our
                                                            software:{' '}
                                                        </span>
                                                        {after}
                                                    </p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                    <PillLink
                                        href={show(project.slug).url}
                                        variant="outline"
                                        className="mt-4"
                                    >
                                        See {project.name}
                                    </PillLink>
                                </div>
                                <BrowserFrame
                                    shot={project.cover}
                                    url={project.url}
                                />
                            </Reveal>
                        </section>
                    ),
                )}
            </div>

            <Contact />
        </>
    );
}
