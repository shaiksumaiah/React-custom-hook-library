import { useState, useRef } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import useFetch from './hooks/useFetch';
import useDebounce from './hooks/useDebounce';
import useIntersectionObserver from './hooks/useIntersectionObserver';
import './App.css';

function App() {
  // useLocalStorage Demo
  const [name, setName] = useLocalStorage('name', 'User');

  // useFetch Demo
  const [shouldFetch, setShouldFetch] = useState(false);
  const { data, loading, error } = useFetch(
    shouldFetch ? 'https://jsonplaceholder.typicode.com/todos/1' : null
  );

  // useDebounce Demo
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // useIntersectionObserver Demo
  const boxRef = useRef(null);
  const entry = useIntersectionObserver(boxRef, { threshold: 0.5 });
  const isVisible = !!entry?.isIntersecting;

  return (
    <div>
      <h1>Custom Hooks Demo</h1>

      <div className="card">
        <h2>useLocalStorage</h2>
        <p>Persists state to localStorage. Refresh to see it kept.</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <p>Hello, {name}!</p>
      </div>

      <div className="card">
        <h2>useFetch</h2>
        <p>Fetches data with simple caching.</p>
        <button onClick={() => setShouldFetch(true)}>
          Fetch Data
        </button>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {data && (
          <pre style={{ textAlign: 'left', overflow: 'auto', maxHeight: '100px' }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>

      <div className="card">
        <h2>useDebounce</h2>
        <p>Updates value after 500ms delay.</p>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type fast..."
        />
        <p>Real-time: {searchTerm}</p>
        <p>Debounced: {debouncedSearchTerm}</p>
      </div>

      <div className="card" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2>useIntersectionObserver</h2>
        <p>Scroll down to see the box change opacity.</p>
        <div
          ref={boxRef}
          className="box"
          style={{
            opacity: isVisible ? 1 : 0.2,
            transform: isVisible ? 'scale(1.2)' : 'scale(1)',
            transition: 'all 0.5s ease'
          }}
        >
          {isVisible ? 'Visible' : 'Hidden'}
        </div>
      </div>
    </div>
  );
}

export default App;
