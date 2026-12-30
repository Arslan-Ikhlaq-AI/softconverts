import { Plus } from 'lucide-react';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { faqs } from '@/data/site';

export default function Questions() {
    return (
        <section
            id="questions"
            className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:py-32"
        >
            <Reveal>
                <RisingTitle
                    className="site-title text-[clamp(2rem,4vw,3.25rem)]"
                    text="Common questions"
                />
            </Reveal>
            <Reveal className="grid gap-3.5" delay={100}>
                {faqs.map(({ question, answer }) => (
                    <details
                        key={question}
                        name="faq"
                        className="site-faq group rounded-[24px] bg-site-soft px-6 open:bg-[color-mix(in_srgb,var(--site-highlight)_16%,var(--site-bg))] sm:px-8"
                    >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-medium text-site-heading [&::-webkit-details-marker]:hidden">
                            {question}
                            <Plus
                                aria-hidden
                                className="size-6 shrink-0 text-site-accent transition-transform duration-300 group-open:rotate-45"
                            />
                        </summary>
                        <p className="max-w-[620px] pb-6">{answer}</p>
                    </details>
                ))}
            </Reveal>
        </section>
    );
}
