import { useEffect, useRef } from 'react';

/** A dot that trails the pointer, grows on links and says "View" on projects. */
export default function Cursor() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dot = ref.current;

        if (!dot) {
            return;
        }

        const target = { x: 0, y: 0 };
        const position = { x: 0, y: 0 };
        let frame = 0;

        const follow = () => {
            position.x += (target.x - position.x) * 0.22;
            position.y += (target.y - position.y) * 0.22;
            dot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;

            const settled =
                Math.abs(target.x - position.x) < 0.1 &&
                Math.abs(target.y - position.y) < 0.1;

            frame = settled ? 0 : requestAnimationFrame(follow);
        };

        const move = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') {
                return;
            }

            target.x = event.clientX;
            target.y = event.clientY;

            if (!dot.dataset.mode) {
                Object.assign(position, target);
            }

            const element =
                event.target instanceof Element ? event.target : null;

            if (element?.closest('[data-cursor="view"]')) {
                dot.dataset.mode = 'view';
            } else if (
                element?.closest('a, button, summary, input, select, textarea')
            ) {
                dot.dataset.mode = 'link';
            } else {
                dot.dataset.mode = 'dot';
            }

            frame ||= requestAnimationFrame(follow);
        };

        const leave = () => {
            delete dot.dataset.mode;
        };

        window.addEventListener('pointermove', move, { passive: true });
        document.documentElement.addEventListener('pointerleave', leave);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', move);
            document.documentElement.removeEventListener('pointerleave', leave);
        };
    }, []);

    return (
        <div ref={ref} className="site-cursor" aria-hidden>
            <span>View</span>
        </div>
    );
}
