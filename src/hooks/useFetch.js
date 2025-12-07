import { useState, useEffect, useRef } from 'react';

const useFetch = (url, options = {}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Simple in-memory cache
    const cache = useRef({});

    useEffect(() => {
        if (!url) return;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            if (cache.current[url]) {
                setData(cache.current[url]);
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(url, options);
                if (!response.ok) {
                    throw new Error(`Error: ${response.statusText}`);
                }
                const result = await response.json();
                cache.current[url] = result;
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]); // options should be stable or memoized if passed as dependency

    return { data, loading, error };
};

export default useFetch;
