import './App.css';
import { useEffect } from 'react';
import { CylinderCarousel } from './components/pages/variant-1/cylinder-carousel.jsx';

function App() {
  useEffect(() => {
    document.body.classList.add('demo-1');
  }, []);

  return (
    <main id="main-content" className="" role="main">
      <CylinderCarousel />
    </main>
  );
}

export default App;
