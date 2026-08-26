import React from 'react';
import { ReactLenis } from 'lenis/react';
import Home from './pages/Home';
import 'lenis/dist/lenis.css';

export default function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.2,
        infinite: false,
        syncTouch: false,
      }}
    >
      <Home />
    </ReactLenis>
  );
}
