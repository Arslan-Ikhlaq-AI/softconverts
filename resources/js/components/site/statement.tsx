import { useRef } from 'react';
import { useScrollFrame } from '@/hooks/use-scroll-frame';

const words =
    'You get one team that plans the system, writes the code and looks after the marketing, so nothing gets lost between three different companies.'.split(
        ' ',
    );

/** A sentence whose words darken one by one as it scrolls into view. */
export default function Statement() {
    const ref = useRef<HTMLParagraphElement>(null);

    useScrollFrame(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const { top, height } = element.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.4;
        const progress = (start - top) / (start - end + height * 0.5);

        [...element.children].forEach((word, index) => {
            const lit = progress * words.length - index;

            (word as HTMLElement).style.opacity = String(
                Math.min(1, Math.max(0.22, lit)),
            );
        });
    });

    return (
        <section className="relative overflow-hidden py-24 lg:py-36">
            <p
                ref={ref}
                className="relative mx-auto max-w-[980px] px-5 text-center text-[clamp(1.6rem,3.7vw,3rem)] leading-[1.4] font-medium tracking-[-0.025em] text-site-heading sm:px-8"
            >
                {words.map((word, index) => (
                    <span key={`${word}-${index}`}>{word} </span>
                ))}
            </p>
        </section>
    );
}
