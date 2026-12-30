import { Check } from 'lucide-react';
import DarkBackdrop from '@/components/site/dark-backdrop';
import PillLink from '@/components/site/pill-link';
import RisingTitle from '@/components/site/rising-title';
import Showcase from '@/components/site/showcase';

const promises = [
    'See the plan before we build',
    'Try every part as it is finished',
    'SEO built in from the start',
];

const rise = (delay: number) =>
    ({ '--rise-delay': `${delay}ms` }) as React.CSSProperties;

export default function Hero() {
    return (
        <section className="relative overflow-x-clip pt-[clamp(8.5rem,20vh,12rem)] pb-20">
            <DarkBackdrop className="bottom-[300px] max-sm:bottom-[190px]" />

            <div className="relative mx-auto max-w-[940px] px-5 text-center text-site-on-deep-muted sm:px-8">
                <RisingTitle
                    className="site-title text-[clamp(2.6rem,6.2vw,5.25rem)] leading-[1.08] tracking-[-0.045em] text-site-on-deep"
                    accentClassName="site-gold"
                    text="We build the software your business *runs on*"
                    as="h1"
                />
                <p
                    className="site-rise mx-auto mt-6 max-w-[600px] text-lg lg:text-[19px]"
                    style={rise(450)}
                >
                    SoftConverts designs the system, builds the product, and
                    brings customers to it with SEO and marketing.
                </p>
                <div
                    className="site-rise mt-8 flex flex-wrap justify-center gap-3"
                    style={rise(560)}
                >
                    <PillLink href="/contact" variant="gold">
                        Start a project
                    </PillLink>
                    <PillLink href="/#work" variant="ghost">
                        See our work
                    </PillLink>
                </div>
                <ul
                    className="site-rise mt-7 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[15px] max-sm:hidden"
                    style={rise(670)}
                >
                    {promises.map((promise) => (
                        <li key={promise} className="flex items-center gap-2.5">
                            <Check
                                aria-hidden
                                strokeWidth={2.6}
                                className="size-4 text-site-on-deep-accent"
                            />
                            {promise}
                        </li>
                    ))}
                </ul>
            </div>

            <Showcase />
        </section>
    );
}
