import { useState } from 'react';
import './App.css';

/**
 * Main App component for FitFinder application
 * This is the root component that will be expanded with features
 */
function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>FitFinder</h1>
        <p className="tagline">Your Personal Fitness Companion</p>
      </header>

      <main className="app-main">
        <section className="welcome-section">
          <h2>Welcome to FitFinder</h2>
          <p>
            Track your fitness journey, find workouts, and achieve your goals.
          </p>

          <div className="counter-demo">
            <button
              onClick={() => setCount((count) => count + 1)}
              className="counter-button"
              aria-label="Increment counter"
            >
              Count: {count}
            </button>
            <p className="hint">
              Click the button to test the React setup
            </p>
          </div>
        </section>

        <section className="features">
          <h3>Coming Soon</h3>
          <ul>
            <li>Personalized workout plans</li>
            <li>Exercise tracking</li>
            <li>Progress analytics</li>
            <li>Nutrition guidance</li>
          </ul>
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React + Vite + TypeScript</p>
      </footer>
    </div>
  );
}

export default App;
