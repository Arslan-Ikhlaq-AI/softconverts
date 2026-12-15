import { useEffect, useEffectEvent } from 'react';

/**
 * Runs the callback on mount and then at most once per frame while the page
 * scrolls or resizes.
 */
export function useScrollFrame(callback: () => void) {
    const run = useEffectEvent(callback);

    useEffect(() => {
        let frame = 0;

        const schedule = () => {
            frame ||= requestAnimationFrame(() => {
                frame = 0;
                run();
            });
        };

        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);
}
