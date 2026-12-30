import { useEffect, useRef, useState } from 'react';

/** Turns true once, the first time the element scrolls into view. */
export function useInView<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -12% 0px' },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return [ref, shown] as const;
}
