import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Bird, Building2, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Contact from '@/components/site/contact';
import ExpertiseTiles from '@/components/site/expertise-tiles';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Platforms from '@/components/site/platforms';
import PostCard from '@/components/site/post-card';
import Reveal from '@/components/site/reveal';
import SectionTitle from '@/components/site/section-title';
import { posts } from '@/data/blog';
import { industries } from '@/data/industries';
import { products } from '@/data/site';
import { show } from '@/routes/work';

const productIcons: Record<string, LucideIcon> = {
    estatecamp: Building2,
    ecscout: Sparkles,
    'abbasi-poultry': Bird,
};

function Industries() {
    return (
        <section className="mx-auto max-w-[1320px] px-3 pb-24 sm:px-8 lg:pb-32">
            <SectionTitle
                label="Industries"
                title="Industries we have *built for*"
            />
            <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
                {industries.map(({ id, label, title, project }, index) => (
                    <li key={id}>
                        <Reveal delay={(index % 2) * 100} className="h-full">
                            <Link
                                href={show(project.slug)}
                                viewTransition
                                className="group flex h-full flex-col overflow-hidden rounded-site-card bg-site shadow-[0_24px_70px_-34px_rgb(60_44_12/0.45)] ring-1 ring-site-line"
                            >
                                <div className="flex items-start justify-between gap-6 p-7 sm:p-9">
                                    <div>
                                        <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.03em] text-site-heading">
                                            {label}
                                        </h3>
                                        <p className="mt-2">{title}</p>
                                    </div>
                                    <span className="mt-1 flex shrink-0 items-center gap-2 font-semibold text-site-heading max-sm:sr-only">
                                        {project.name}
                                        <ArrowRight
                                            aria-hidden
                                            className="size-5 text-site-accent transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </span>
                                </div>
                                <div className="mt-auto pl-7 sm:pl-9">
                                    <img
                                        src={project.cover.src}
                                        alt={project.cover.alt}
                                        loading="lazy"
                                        className="aspect-[2.1] w-full rounded-tl-site-media border-t border-l border-site-line object-cover object-top-left transition-transform duration-700 ease-site group-hover:-translate-x-2 group-hover:-translate-y-2"
                                    />
                                </div>
                            </Link>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Products() {
    return (
        <section className="mx-auto max-w-[1320px] px-3 py-24 sm:px-8 lg:py-32">
            <SectionTitle
                label="Products"
                title="Software of *our own making*"
                text="Each one started with a real working day. Use them as they are, or as the starting point for yours."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
                {products.map(({ id, name, title }, index) => {
                    const Icon = productIcons[id];

                    return (
                        <li key={id}>
                            <Reveal delay={index * 100} className="h-full">
                                <a
                                    href={`/products#${id}`}
                                    className="group flex h-full flex-col items-start rounded-site-card bg-site p-7 shadow-[0_24px_70px_-34px_rgb(60_44_12/0.45)] ring-1 ring-site-line sm:p-9"
                                >
                                    <span className="grid size-16 place-items-center rounded-2xl bg-site-deep text-site-on-deep-accent">
                                        <Icon
                                            aria-hidden
                                            strokeWidth={1.6}
                                            className="size-7"
                                        />
                                    </span>
                                    <h3 className="mt-8 text-xl font-semibold text-site-heading">
                                        {name}
                                    </h3>
                                    <p className="mt-2 mb-6">{title}</p>
                                    <span className="mt-auto flex items-center gap-2 font-semibold text-site-heading">
                                        Learn more
                                        <ArrowRight
                                            aria-hidden
                                            className="size-5 text-site-accent transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </span>
                                </a>
                            </Reveal>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function Articles() {
    return (
        <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 lg:pb-32">
            <SectionTitle label="Blog" title="What we *learned doing it*" />
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
                {posts.slice(0, 3).map((post, index) => (
                    <li key={post.slug}>
                        <Reveal delay={index * 100}>
                            <PostCard post={post} />
                        </Reveal>
                    </li>
                ))}
            </ul>
            <div className="mt-14 text-center">
                <PillLink href="/blog" variant="outline">
                    Read the blog
                </PillLink>
            </div>
        </section>
    );
}

export default function Expertise() {
    return (
        <>
            <Head title="Expertise">
                <meta
                    head-key="description"
                    name="description"
                    content="Strategy, design, development, growth, artificial intelligence and managed services from one team, on platforms such as Laravel, React, Flutter, Shopify and WordPress."
                />
            </Head>
            <PageIntro
                page="Expertise"
                title="From first idea to *everyday use*"
                text="Strategy, design, development, growth, AI and managed services, all from one team."
            />
            <ExpertiseTiles />
            <Industries />
            <Platforms />
            <Products />
            <Articles />
            <Contact />
        </>
    );
}
