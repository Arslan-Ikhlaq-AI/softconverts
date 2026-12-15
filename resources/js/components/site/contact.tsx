import ContactEmail from '@/components/site/contact-email';
import ContactForm from '@/components/site/contact-form';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';

export default function Contact() {
    return (
        <section id="contact" className="px-3 pb-5 sm:px-5">
            <div className="relative overflow-hidden rounded-[40px] bg-site-soft">
                <div
                    aria-hidden
                    className="absolute -bottom-72 -left-40 size-[900px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--site-highlight)_32%,transparent),transparent)]"
                />
                <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:py-28">
                    <Reveal>
                        <RisingTitle
                            className="site-title text-[clamp(2.2rem,5vw,4rem)]"
                            text="Tell us what you want to *build*"
                        />
                        <p className="mt-6 max-w-[440px] text-lg">
                            A few lines are enough. Tell us what your business
                            does, what is slowing it down, and what you would
                            like to have instead.
                        </p>
                        <p className="mt-10">Or write to us directly</p>
                        <div className="mt-1 text-site-heading">
                            <ContactEmail />
                        </div>
                    </Reveal>

                    <Reveal
                        delay={100}
                        className="rounded-site-card bg-site p-6 shadow-[0_30px_70px_-40px_rgb(0_0_0/0.4)] sm:p-9"
                    >
                        <ContactForm />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
