import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import ContactEmail from '@/components/site/contact-email';
import ContactForm from '@/components/site/contact-form';
import PageIntro from '@/components/site/page-intro';
import Questions from '@/components/site/questions';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';

const nextSteps = [
    {
        title: 'We read it and write back',
        text: 'You get a reply by email with our questions about your project.',
    },
    {
        title: 'You show us how you work',
        text: 'We go through what happens today, what slows it down and what you want instead.',
    },
    {
        title: 'You get a plan',
        text: 'It lists the main parts, the order we would build them in and where to start.',
    },
];

const helpful = [
    'What your business does and who will use the system',
    'The tools you use today, even if it is a spreadsheet',
    'When you would like to have it ready',
];

export default function ContactPage() {
    return (
        <>
            <Head title="Contact">
                <meta
                    head-key="description"
                    name="description"
                    content="Tell SoftConverts about your project. A few lines are enough, and we reply by email with questions and a first step."
                />
            </Head>
            <PageIntro
                page="Contact"
                title="Tell us what is *slowing you down*"
                text="Send the form or write to us by email. A few lines are enough to start."
                cover={
                    <div className="site-rise grid overflow-hidden rounded-site-card bg-site text-left text-site-text shadow-[0_30px_70px_-30px_rgb(0_0_0/0.45)] lg:grid-cols-[380px_1fr]">
                        <div className="relative overflow-hidden bg-site-deep-raised p-6 text-site-on-deep-muted sm:p-10">
                            <div
                                aria-hidden
                                className="absolute -right-40 -bottom-52 size-[520px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--site-highlight)_26%,transparent),transparent)]"
                            />
                            <div className="relative">
                                <h2 className="text-xl font-semibold tracking-[-0.02em] text-site-on-deep">
                                    Write to us directly
                                </h2>
                                <p className="mt-2">
                                    Prefer your own email app? This address
                                    reaches the same team.
                                </p>
                                <div className="mt-4 text-site-on-deep">
                                    <ContactEmail />
                                </div>
                                <div className="mt-10 border-t border-site-deep-line pt-8 max-lg:hidden">
                                    <h2 className="text-xl font-semibold tracking-[-0.02em] text-site-on-deep">
                                        Helpful to mention
                                    </h2>
                                    <ul className="mt-4 grid gap-3">
                                        {helpful.map((item) => (
                                            <li
                                                key={item}
                                                className="flex gap-3"
                                            >
                                                <Check
                                                    aria-hidden
                                                    className="mt-1 size-5 shrink-0 text-site-on-deep-accent"
                                                />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="grid content-center p-6 sm:p-10">
                            <ContactForm />
                        </div>
                    </div>
                }
            />

            <section className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 lg:pt-32">
                <RisingTitle
                    className="site-title text-[clamp(2rem,4vw,3.25rem)]"
                    text="What happens *after you send it*"
                />
                <ol className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
                    {nextSteps.map(({ title, text }, index) => (
                        <li key={title}>
                            <Reveal
                                delay={index * 100}
                                className="border-t-2 border-site-accent pt-6"
                            >
                                <span
                                    aria-hidden
                                    className="grid size-10 place-items-center rounded-full bg-site-deep font-semibold text-site-on-deep-accent"
                                >
                                    {index + 1}
                                </span>
                                <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-site-heading">
                                    {title}
                                </h3>
                                <p className="mt-2">{text}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </section>

            <Questions />
        </>
    );
}
