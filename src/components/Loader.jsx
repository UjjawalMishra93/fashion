import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const Loader = ({ onLoaded }) => {
    const [percent, setPercent] = useState(0);
    const loaderRef = useRef(null);
    const counterRef = useRef(null);

    useEffect(() => {
        let count = 0;
        const interval = setInterval(() => {
            count += Math.floor(Math.random() * 5) + 1;
            if (count >= 100) {
                count = 100;
                clearInterval(interval);

                // Final transition
                gsap.to(loaderRef.current, {
                    yPercent: -100,
                    duration: 1.2,
                    ease: 'expo.inOut',
                    delay: 0.5,
                    onComplete: onLoaded
                });
            }
            setPercent(count);
        }, 50);

        return () => clearInterval(interval);
    }, [onLoaded]);

    return (
        <div className="loader" ref={loaderRef}>
            <div className="loader-content">
                <div className="loader-top">
                    <span className="monospace">INITIALIZING SYSTEM</span>
                    <span className="monospace">COLLECTION_2026_FS</span>
                </div>
                <div className="loader-counter" ref={counterRef}>
                    {percent.toString().padStart(3, '0')}%
                </div>
                <div className="loader-bottom">
                    <span className="monospace">FASHION HOUSE © ALL RIGHTS RESERVED</span>
                </div>
            </div>

            <style>{`
        .loader {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #000;
          color: #fff;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loader-content {
          width: 80%;
          height: 80%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .loader-top, .loader-bottom {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          letter-spacing: 2px;
        }
        .loader-counter {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(80px, 15vw, 200px);
          line-height: 0.8;
          text-align: center;
        }
        .monospace {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
        </div>
    );
};

export default Loader;
