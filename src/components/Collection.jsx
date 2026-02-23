import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import col1 from '../assets/col1.png';
import col2 from '../assets/col2.png';

gsap.registerPlugin(ScrollTrigger);

const Collection = () => {
    const containerRef = useRef(null);
    const itemsRef = useRef([]);

    useEffect(() => {
        itemsRef.current.forEach((item, index) => {
            gsap.fromTo(item,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }, []);

    return (
        <section className="collection container" id="work" ref={containerRef}>
            <div className="collection-header">
                <h2 className="monospace">SELECTED_WORKS</h2>
                <div className="collection-line"></div>
            </div>

            <div className="collection-grid">
                <div className="collection-item" ref={el => itemsRef.current[0] = el}>
                    <div className="item-img-wrapper">
                        <img src={col1} alt="Accessories" />
                    </div>
                    <div className="item-info">
                        <span className="monospace">001</span>
                        <h3>SCULPTED FORM</h3>
                        <p className="monospace">ARCHITECTURAL ACCESSORIES</p>
                    </div>
                </div>

                <div className="collection-item large" ref={el => itemsRef.current[1] = el}>
                    <div className="item-img-wrapper">
                        <img src={col2} alt="Movement" />
                    </div>
                    <div className="item-info">
                        <span className="monospace">002</span>
                        <h3>URBAN MOTION</h3>
                        <p className="monospace">AUTUMN_REVEAL</p>
                    </div>
                </div>
            </div>

            <style>{`
        .collection {
          padding: 150px 0;
        }
        .collection-header {
          margin-bottom: 80px;
          display: flex;
          align-items: center;
          gap: 40px;
        }
        .collection-header h2 {
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 4px;
        }
        .collection-line {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.1);
        }
        .collection-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 100px;
          align-items: end;
        }
        .collection-item {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .item-img-wrapper {
          overflow: hidden;
          background: #1a1a1a;
          aspect-ratio: 4/5;
        }
        .item-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .collection-item:hover img {
          transform: scale(1.05);
        }
        .item-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .item-info span {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        .item-info h3 {
          font-size: 32px;
          letter-spacing: -1px;
        }
        .item-info p {
          font-size: 10px;
          color: rgba(255,255,255,0.6);
          letter-spacing: 2px;
        }
        @media (max-width: 900px) {
          .collection-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}</style>
        </section>
    );
};

export default Collection;
