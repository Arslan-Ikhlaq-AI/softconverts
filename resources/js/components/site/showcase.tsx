import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import BrowserFrame from '@/components/site/browser-frame';
import PillLink from '@/components/site/pill-link';
import { showcase } from '@/data/site';
import { cn } from '@/lib/utils';
import { show } from '@/routes/work';

const control =
    'hidden size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-site-on-deep sm:grid transition-colors duration-300 hover:bg-site-highlight hover:text-site-heading';

/** Project previews that play on their own, with tabs to pick one. */
export default function Showcase() {
    const [slide, setSlide] = useState({ active: 0, previous: -1 });
    const [playing, setPlaying] = useState(true);
    const [hovered, setHovered] = useState(false);
    const tabs = useRef<HTMLDivElement>(null);
    const { active, previous } = slide;
    const current = showcase[active];

    const open = (index: number) => {
        if (index !== active) {
            setSlide({ active: index, previous: active });
            // On a phone the tabs scroll sideways, so bring this one into view
            const tab = tabs.current?.children[index] as HTMLElement;

            tabs.current?.scrollTo({
                left: tab.offsetLeft - 60,
                behavior: 'smooth',
            });
        }
    };
    const go = (step: number) =>
        open((active + step + showcase.length) % showcase.length);

    return (
        <div
            className="site-rise site-tilt relative mx-auto mt-11 max-w-[1320px] px-3 sm:px-5"
            style={{ '--rise-delay': '700ms' } as React.CSSProperties}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Light rising from behind the window */}
            <span
                aria-hidden
                className="absolute -top-24 left-1/2 h-64 w-[min(1180px,100%)] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--site-highlight)_24%,transparent),transparent)]"
            />
            <div className="relative rounded-site-card border border-site-deep-line bg-[linear-gradient(170deg,#2b2823,#161514_45%)] p-3 shadow-[0_0_90px_-20px_color-mix(in_srgb,var(--site-highlight)_22%,transparent),0_50px_90px_-45px_rgb(0_0_0/0.7)] sm:p-4">
                {/* Light along the top edge, where the circuit lines arrive */}
                <span
                    aria-hidden
                    className="absolute inset-x-10 -top-px h-px bg-linear-to-r from-transparent via-site-highlight to-transparent"
                />
                <div className="mb-3 flex items-center gap-2 sm:mb-4">
                    <div
                        ref={tabs}
                        className="relative flex flex-1 [scrollbar-width:none] gap-2 overflow-x-auto"
                    >
                        {showcase.map(({ label, icon: Icon }, index) => (
                            <button
                                key={label}
                                type="button"
                                aria-pressed={index === active}
                                onClick={() => open(index)}
                                className={cn(
                                    'relative flex shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-full px-4.5 py-2 text-[15px] font-medium transition-colors duration-500',
                                    index === active
                                        ? 'bg-white text-site-heading'
                                        : 'bg-white/8 text-site-on-deep-muted hover:bg-white/15 hover:text-site-on-deep',
                                )}
                            >
                                <Icon
                                    aria-hidden
                                    strokeWidth={1.8}
                                    className={cn(
                                        'size-4',
                                        index === active && 'text-site-accent',
                                    )}
                                />
                                {label}
                                {index === active && playing && (
                                    <span
                                        key={active}
                                        onAnimationEnd={() => go(1)}
                                        className="site-tab-progress absolute inset-x-0 bottom-0 h-[3px] bg-site-accent"
                                        style={
                                            {
                                                '--tab-time': '6s',
                                                animationPlayState: hovered
                                                    ? 'paused'
                                                    : 'running',
                                            } as React.CSSProperties
                                        }
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="hidden gap-2 sm:flex">
                        <button
                            type="button"
                            aria-label="Previous project"
                            onClick={() => go(-1)}
                            className={control}
                        >
                            <ChevronLeft className="size-5" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next project"
                            onClick={() => go(1)}
                            className={control}
                        >
                            <ChevronRight className="size-5" />
                        </button>
                        <button
                            type="button"
                            aria-label={
                                playing ? 'Pause slideshow' : 'Play slideshow'
                            }
                            onClick={() => setPlaying(!playing)}
                            className={control}
                        >
                            {playing ? (
                                <Pause className="size-4" />
                            ) : (
                                <Play className="size-4" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="grid">
                    {showcase.map(({ label, project, shot }, index) => (
                        <div
                            key={label}
                            aria-hidden={index !== active}
                            className={cn(
                                'col-start-1 row-start-1',
                                index === active && 'z-20',
                                index === active &&
                                    previous !== -1 &&
                                    'site-wipe',
                                index === previous && 'z-10',
                                index !== active &&
                                    index !== previous &&
                                    'invisible',
                            )}
                        >
                            <BrowserFrame
                                shot={shot}
                                url={project.url}
                                eager={index === 0}
                                wide
                            />
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-4 pb-1">
                    <p
                        key={current.label}
                        className="site-rise font-medium text-site-on-deep"
                    >
                        {current.caption}
                    </p>
                    <PillLink
                        href={show(current.project.slug).url}
                        size="sm"
                        variant="ghost"
                    >
                        View case study
                    </PillLink>
                </div>
            </div>
        </div>
    );
}
