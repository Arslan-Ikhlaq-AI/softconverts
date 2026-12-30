import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const POINTS = 64;
const DRAW_SECONDS = 2.4;
/** The turn is slow, so about 30 frames a second looks the same and costs half. */
const FRAME_GAP = 30;

type Props = { className?: string; onDark?: boolean };

/** A silk ribbon of fine lines that draws itself in, then slowly turns. */
export default function Ribbon({ className, onDark = false }: Props) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const context = canvas?.getContext('2d');

        if (!canvas || !context) {
            return;
        }

        const still = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        const style = getComputedStyle(canvas);
        const color = (name: string) => style.getPropertyValue(name).trim();
        const from = color('--site-highlight');
        const to = color(onDark ? '--site-on-deep-line' : '--site-accent');
        const pointer = { x: 0.5, y: 0.5, easedX: 0.5, easedY: 0.5 };
        let lines = 0;
        let width = 0;
        let height = 0;
        let frame = 0;
        let started = 0;
        let last = 0;

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio, 1.5);

            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            lines = width < 700 ? 28 : 46;
        };

        const draw = (time: number, drawn: number) => {
            const gradient = context.createLinearGradient(0, 0, width, 0);

            gradient.addColorStop(0.08, from);
            gradient.addColorStop(0.62, to);
            context.clearRect(0, 0, width, height);
            context.strokeStyle = gradient;
            context.lineWidth = 1;

            const lean = (pointer.easedX - 0.5) * 0.5;
            const lift = (pointer.easedY - 0.5) * 0.05;

            for (let line = 0; line < lines; line++) {
                const across = line / (lines - 1);
                const end = Math.min(1, drawn * 1.35 - across * 0.35);

                if (end <= 0) {
                    continue;
                }

                // Each line sits at its own angle around the ribbon, so the
                // folds bunch up and open out as the whole thing turns.
                context.globalAlpha = 0.16 + 0.44 * Math.sin(across * Math.PI);
                context.beginPath();

                for (let point = 0; point <= POINTS; point++) {
                    const u = (point / POINTS) * end;
                    const angle =
                        u * 3.9 + across * 2.3 + time * 0.2 + lean - 0.5;
                    const size = 0.19 + 0.06 * Math.sin(u * 3.2 - time * 0.16);
                    const path =
                        0.66 -
                        0.34 * u +
                        0.07 * Math.sin(u * 4.4 - time * 0.22) +
                        lift;

                    context.lineTo(
                        u * width * 1.04 - width * 0.02,
                        (path + size * Math.sin(angle)) * height,
                    );
                }

                context.stroke();
            }

            context.globalAlpha = 1;
        };

        resize();

        if (still) {
            draw(6, 1);
        }

        const sizes = new ResizeObserver(() => {
            resize();

            if (still) {
                draw(6, 1);
            }
        });

        sizes.observe(canvas);

        if (still) {
            return () => sizes.disconnect();
        }

        const animate = (now: number) => {
            frame = requestAnimationFrame(animate);
            started ||= now;

            const progress = Math.min(1, (now - started) / 1000 / DRAW_SECONDS);

            if (progress === 1 && now - last < FRAME_GAP) {
                return;
            }

            last = now;
            pointer.easedX += (pointer.x - pointer.easedX) * 0.05;
            pointer.easedY += (pointer.y - pointer.easedY) * 0.05;

            draw(6 + (now - started) / 1000, 1 - (1 - progress) ** 3);
        };

        const move = (event: PointerEvent) => {
            pointer.x = event.clientX / window.innerWidth;
            pointer.y = event.clientY / window.innerHeight;
        };

        const visibility = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);

            if (entry.isIntersecting) {
                frame = requestAnimationFrame(animate);
            }
        });

        visibility.observe(canvas);
        window.addEventListener('pointermove', move, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            sizes.disconnect();
            visibility.disconnect();
            window.removeEventListener('pointermove', move);
        };
    }, [onDark]);

    return (
        <canvas
            ref={ref}
            aria-hidden
            className={cn('pointer-events-none', className)}
        />
    );
}
