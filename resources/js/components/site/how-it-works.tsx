import BrowserFrame from '@/components/site/browser-frame';
import Reveal from '@/components/site/reveal';
import type { WorkStep } from '@/data/site';
import { cn } from '@/lib/utils';

/** The steps of a day in the software, each with the screen it happens on. */
export default function HowItWorks({
    steps,
    className,
}: {
    steps: WorkStep[];
    className?: string;
}) {
    return (
        <ol className={cn('grid gap-x-8 gap-y-14 sm:grid-cols-2', className)}>
            {steps.map(({ title, text, shot }, index) => (
                <li key={title}>
                    <Reveal delay={(index % 2) * 100}>
                        <BrowserFrame shot={shot} />
                        <div className="mt-6 flex gap-4">
                            <span
                                aria-hidden
                                className="grid size-10 shrink-0 place-items-center rounded-full bg-site-deep font-semibold text-site-on-deep-accent"
                            >
                                {index + 1}
                            </span>
                            <div>
                                <h3 className="text-xl font-semibold tracking-[-0.02em] text-site-heading">
                                    {title}
                                </h3>
                                <p className="mt-1.5">{text}</p>
                            </div>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}
