import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Studio from './pages/Studio';
import Contact from './pages/Contact';

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app">
      {loading && <Loader onLoaded={() => setLoading(false)} />}

      {!loading && (
        <>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route index element={<Home />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>

          <footer className="footer container">
            <div className="footer-top">
              <h2 className="footer-logo">FASHION HOUSE</h2>
              <div className="footer-links monospace">
                <div className="col">
                  <span>INSTAGRAM</span>
                  <span>TWITTER</span>
                  <span>VIMEO</span>
                </div>
                <div className="col">
                  <span>PRIVACY</span>
                  <span>TERMS</span>
                  <span>COOKIES</span>
                </div>
              </div>
            </div>
            <div className="footer-bottom monospace">
              <span>© 2026_EST_PARIS_NYC</span>
              <span>BASED_ON_CREATIVITY</span>
            </div>
          </footer>
        </>
      )}

      <style>{`
        .footer {
          padding-bottom: 60px;
        }
        .footer-top {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 80px 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          background: #0d0d0d;
        }
        .footer-logo {
          font-size: clamp(40px, 10vw, 100px);
          line-height: 0.8;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
        }
        .footer-links {
          display: flex;
          gap: 100px;
          font-size: 10px;
          letter-spacing: 2px;
        }
        .footer-links .col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: rgba(255,255,255,0.4);
          padding-top: 40px;
          border-top: 1px solid rgba(255,255,255,0.05);
          background: #0d0d0d;
        }
        .monospace {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
    </div>
  );
}

export default App;
