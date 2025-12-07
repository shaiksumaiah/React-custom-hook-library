import { useEffect, useState, useRef } from 'react';

function useIntersectionObserver(elementRef, { threshold = 0, root = null, rootMargin = '0%' } = {}) {
    const [entry, setEntry] = useState(null);

    useEffect(() => {
        const node = elementRef?.current;
        const hasIOSupport = !!window.IntersectionObserver;

        if (!hasIOSupport || !node) return;

        const observerParams = { threshold, root, rootMargin };
        const observer = new IntersectionObserver(([entry]) => {
            setEntry(entry);
        }, observerParams);

        observer.observe(node);

        return () => observer.disconnect();
    }, [elementRef, JSON.stringify(threshold), root, rootMargin]);

    return entry;
}

export default useIntersectionObserver;
