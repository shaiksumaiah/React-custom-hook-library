# Custom Hook Library & Demo

This project demonstrates a collection of custom React hooks and a sample application to showcase their functionality.

## Implemented Hooks

The following hooks are located in `src/hooks/`:

### 1. `useLocalStorage`
- **Purpose**: Persist state to `localStorage` so it survives page reloads.
- **Usage**: `const [value, setValue] = useLocalStorage('key', initialValue);`

### 2. `useFetch`
- **Purpose**: Fetch data from an API with built-in caching.
- **Usage**: `const { data, loading, error } = useFetch(url);`

### 3. `useDebounce`
- **Purpose**: Delay updating a value until a specified delay has passed (useful for search inputs).
- **Usage**: `const debouncedValue = useDebounce(value, delayInMs);`

### 4. `useIntersectionObserver`
- **Purpose**: Detect when an element enters the viewport (useful for lazy loading or animations).
- **Usage**: `const entry = useIntersectionObserver(ref, options);`

## Project Structure

```
src/
  hooks/                  # Custom hooks source code
    useLocalStorage.js
    useFetch.js
    useDebounce.js
    useIntersectionObserver.js
  App.jsx                 # Demo application showing all hooks in action
  main.jsx               # Entry point
```

## How to Run

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Open the app**:
    Visit `http://localhost:5173` (or the port shown in your terminal, e.g., 5174).

## Building for Production

To create a production build:

```bash
npm run build
```
