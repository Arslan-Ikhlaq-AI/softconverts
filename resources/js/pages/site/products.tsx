import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import Contact from '@/components/site/contact';
import HowItWorks from '@/components/site/how-it-works';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { products } from '@/data/site';
import { cn } from '@/lib/utils';
import { show } from '@/routes/work';

export default function Products() {
    return (
        <>
            <Head title="Products">
                <meta
                    head-key="description"
                    name="description"
                    content="EstateCamp for staff accommodation, its AI assistant ECScout, and Abbasi Poultry Services for poultry supply."
                />
            </Head>
            <PageIntro
                page="Products"
                title="Software that is *already at work*"
                text="EstateCamp runs staff accommodation in the UAE, with ECScout as its assistant. Abbasi Poultry Services runs a poultry supply business in Pakistan. All three are live today."
            >
                <PillLink href="#estatecamp" variant="gold">
                    See EstateCamp
                </PillLink>
                <PillLink href="#abbasi-poultry" variant="ghost">
                    See Abbasi Poultry
                </PillLink>
            </PageIntro>

            <div className="mx-auto grid max-w-[1320px] gap-24 px-5 py-24 sm:px-8 lg:gap-36 lg:py-36">
                {products.map(
                    (
                        {
                            id,
                            name,
                            kind,
                            title,
                            text,
                            points,
                            shot,
                            project,
                            steps,
                        },
                        index,
                    ) => (
                        <section
                            key={id}
                            id={id}
                            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                        >
                            <Reveal
                                className={cn(
                                    'lg:col-span-7',
                                    index % 2 === 1 && 'lg:order-last',
                                )}
                            >
                                <div className="site-curtain rounded-site-card bg-[linear-gradient(150deg,#2b2823,var(--site-deep)_60%)] p-5 sm:p-9">
                                    <BrowserFrame shot={shot} />
                                </div>
                            </Reveal>
                            <Reveal className="lg:col-span-5" delay={100}>
                                <p className="font-medium text-site-accent-text">
                                    {name}
                                </p>
                                <RisingTitle
                                    className="site-title mt-2 text-[clamp(1.8rem,3.2vw,2.75rem)]"
                                    text={title}
                                />
                                <p className="mt-2 font-medium text-site-heading">
                                    {kind}
                                </p>
                                <p className="mt-4 text-lg">{text}</p>
                                <ul className="mt-6 grid gap-3">
                                    {points.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-center gap-3 font-medium text-site-heading"
                                        >
                                            <Check
                                                aria-hidden
                                                strokeWidth={3}
                                                className="size-4 shrink-0 text-site-accent"
                                            />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                                <PillLink
                                    href={show(project.slug).url}
                                    variant="outline"
                                    className="mt-8"
                                >
                                    Read the case study
                                </PillLink>
                            </Reveal>
                            {steps && (
                                <div className="pt-6 lg:col-span-12 lg:pt-12">
                                    <h3 className="site-title mb-10 text-[clamp(1.6rem,2.6vw,2.2rem)]">
                                        How it works
                                    </h3>
                                    <HowItWorks
                                        steps={steps}
                                        className="lg:grid-cols-3"
                                    />
                                </div>
                            )}
                        </section>
                    ),
                )}
            </div>

            <Contact />
        </>
    );
}
