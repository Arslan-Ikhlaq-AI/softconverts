import type { Shot } from '@/data/site';
import { SHOT_WIDTH } from '@/data/site';
import { cn } from '@/lib/utils';

type Props = {
    shot: Shot;
    url?: string;
    className?: string;
    eager?: boolean;
    /** Shows less of the bottom, so a very wide frame still fits a screen. */
    wide?: boolean;
    /** Lets the browser morph this frame into the same one on the next page. */
    transitionName?: string;
};

/** A project screenshot inside a simple browser window, or phones on their own. */
export default function BrowserFrame({
    shot,
    url,
    className,
    eager,
    wide,
    transitionName,
}: Props) {
    return (
        <figure
            style={{ viewTransitionName: transitionName }}
            className={cn(
                'overflow-hidden rounded-site-media border border-black/10 bg-white shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)]',
                shot.phones && '@container',
                className,
            )}
        >
            {!shot.phones && (
                <div className="flex h-9 items-center gap-1.5 border-b border-black/5 bg-[#f1f1f1] px-4">
                    {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
                        <span
                            key={color}
                            className="size-2.5 rounded-full"
                            style={{ background: color }}
                        />
                    ))}
                    {url && (
                        <span className="mx-auto truncate rounded-full bg-white px-5 text-xs leading-6 text-[#5f5f5f]">
                            {url.replace('https://', '')}
                        </span>
                    )}
                </div>
            )}
            <img
                src={shot.src}
                alt={shot.alt}
                width={SHOT_WIDTH}
                height={shot.height}
                loading={eager ? 'eager' : 'lazy'}
                className={cn(
                    'block aspect-[1.73] w-full object-cover object-top',
                    wide && 'sm:aspect-[1.95]',
                    // As tall as a framed picture, so a row of them lines up
                    shot.phones && 'aspect-auto h-[calc(100cqw/1.73+2.25rem)]',
                )}
            />
        </figure>
    );
}
