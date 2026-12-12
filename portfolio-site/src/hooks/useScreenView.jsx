import { useState, useEffect } from 'react';

// For the header's active tab: a section counts as "on screen" while it crosses a thin band a third of
// the way down the viewport, so only one section is active at a time.
export const SECTION_SPY = { rootMargin: '-30% 0px -60% 0px', threshold: 0 };

export default function useOnScreen(ref, options) {
    const [isIntersecting, setIntersecting] = useState(false);
    const rootMargin = options?.rootMargin;
    const threshold = options?.threshold ?? 0.1;

    useEffect(() => {
        const node = ref.current;

        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIntersecting(entry.isIntersecting),
            { rootMargin, threshold }
        );

        observer.observe(node);

        return () => {
            if (node) {
                observer.unobserve(node);
            }
        };
    }, [ref, rootMargin, threshold]);

    return isIntersecting;
}
