import { useEffect, useRef } from 'react';
import { CELL } from '@/components/site/circuit';

const SIZE = 440;

/** A soft light under the mouse in which the dots of the grid shine. */
export default function PointerLight() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const light = ref.current;
        const area = light?.parentElement;

        if (!light || !area) {
            return;
        }

        let frame = 0;
        let pointer = { x: 0, y: 0 };

        const place = () => {
            frame = 0;

            const box = area.getBoundingClientRect();
            const left = pointer.x - box.left - SIZE / 2;
            const top = pointer.y - box.top - SIZE / 2;

            light.style.translate = `${left}px ${top}px`;
            // Moves the pattern back, so its dots stay on those of the grid
            light.style.backgroundPosition = `${((box.width / 2 - left) % CELL) - CELL / 2}px ${(-top % CELL) - CELL / 2}px`;
            light.style.opacity = pointer.y < box.bottom ? '1' : '0';
        };

        const move = (event: PointerEvent) => {
            if (event.pointerType === 'mouse') {
                pointer = { x: event.clientX, y: event.clientY };
                frame ||= requestAnimationFrame(place);
            }
        };

        window.addEventListener('pointermove', move, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', move);
        };
    }, []);

    return (
        <div
            ref={ref}
            className="absolute top-0 left-0 opacity-0 transition-opacity duration-500"
            style={{
                width: SIZE,
                height: SIZE,
                backgroundColor:
                    'color-mix(in srgb, var(--site-highlight) 9%, transparent)',
                backgroundImage:
                    'radial-gradient(circle, var(--site-highlight) 1.3px, transparent 1.8px)',
                backgroundSize: `${CELL}px ${CELL}px`,
                maskImage: 'radial-gradient(closest-side, #000, transparent)',
            }}
        />
    );
}
