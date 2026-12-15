import { Head } from '@inertiajs/react';
import Contact from '@/components/site/contact';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { serviceVisuals } from '@/components/site/service-visuals';
import { principles, services } from '@/data/site';
import { cn } from '@/lib/utils';

export default function Services() {
    return (
        <>
            <Head title="Services">
                <meta
                    head-key="description"
                    name="description"
                    content="System design, software development, SEO and marketing from one team. See what each service includes and what you get."
                />
            </Head>
            <PageIntro
                page="Services"
                title="Planned, built and *brought to market*"
                text="Four services from one team. Take all of them, or only the part you need."
            >
                <PillLink href="/contact" variant="gold">
                    Start a project
                </PillLink>
                <PillLink href="/products" variant="ghost">
                    See our products
                </PillLink>
            </PageIntro>

            <div className="mx-auto grid max-w-[1320px] gap-24 px-5 py-24 sm:px-8 lg:gap-36 lg:py-36">
                {services.map(
                    (
                        { id, label, title, text, points, result, cta },
                        index,
                    ) => {
                        const Visual = serviceVisuals[index];

                        return (
                            <section
                                key={id}
                                id={id}
                                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                            >
                                <Reveal
                                    className={cn(
                                        index % 2 === 1 && 'lg:order-last',
                                    )}
                                >
                                    <div
                                        aria-hidden
                                        className="site-curtain grid items-center rounded-site-card p-6 sm:p-12 lg:min-h-[540px]"
                                        style={{
                                            background: `var(--site-card-${index + 1})`,
                                            color: `var(--site-card-${index + 1}-text)`,
                                        }}
                                    >
                                        <Visual />
                                    </div>
                                </Reveal>
                                <Reveal delay={100}>
                                    <p className="font-medium text-site-accent-text">
                                        {label}
                                    </p>
                                    <RisingTitle
                                        className="site-title mt-2 text-[clamp(1.8rem,3.2vw,2.75rem)]"
                                        text={title}
                                    />
                                    <p className="mt-4 text-lg">{text}</p>
                                    <dl className="mt-7">
                                        {points.map((point) => (
                                            <div
                                                key={point.title}
                                                className="grid gap-x-6 border-t border-site-line py-4 sm:grid-cols-[170px_1fr]"
                                            >
                                                <dt className="font-semibold text-site-heading">
                                                    {point.title}
                                                </dt>
                                                <dd>{point.text}</dd>
                                            </div>
                                        ))}
                                        <div className="grid gap-x-6 border-y border-site-line py-4 sm:grid-cols-[170px_1fr]">
                                            <dt className="font-semibold text-site-accent-text">
                                                What you get
                                            </dt>
                                            <dd className="font-medium text-site-heading">
                                                {result}
                                            </dd>
                                        </div>
                                    </dl>
                                    <PillLink
                                        href={`/contact?service=${id}`}
                                        variant="outline"
                                        className="mt-8"
                                    >
                                        {cta}
                                    </PillLink>
                                </Reveal>
                            </section>
                        );
                    },
                )}
            </div>

            <section className="bg-site-soft py-24 lg:py-32">
                <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
                    <Reveal className="lg:sticky lg:top-32 lg:self-start">
                        <RisingTitle
                            className="site-title text-[clamp(2rem,4.2vw,3.4rem)]"
                            text="What you can *expect from us*"
                        />
                    </Reveal>
                    <dl>
                        {principles.map(({ title, text }) => (
                            <Reveal
                                key={title}
                                className="border-t border-site-line py-8 last:border-b"
                            >
                                <dt className="text-2xl font-semibold tracking-[-0.02em] text-site-heading">
                                    {title}
                                </dt>
                                <dd className="mt-3 max-w-[560px] text-lg">
                                    {text}
                                </dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </section>

            <div className="pt-5">
                <Contact />
            </div>
        </>
    );
}
