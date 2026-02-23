import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroImg from '../assets/hero.png';

const Hero = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });

        tl.fromTo(imgRef.current,
            { scale: 1.2, filter: 'grayscale(100%)' },
            { scale: 1, filter: 'grayscale(0%)', duration: 2.5 }
        )
            .fromTo(titleRef.current.querySelectorAll('span'),
                { y: 100, skewY: 7 },
                { y: 0, skewY: 0, stagger: 0.1 },
                '-=2'
            );
    }, []);

    return (
        <section className="hero" ref={containerRef}>
            <div className="hero-img-wrapper">
                <img src={heroImg} alt="Fashion Hero" ref={imgRef} />
            </div>

            <div className="hero-content">
                <h1 ref={titleRef}>
                    <div className="line"><span>ESSENCE</span></div>
                    <div className="line"><span>SUBSTANCE</span></div>
                </h1>
                <div className="hero-footer">
                    <p className="monospace">AUTUMN / WINTER 2026</p>
                    <div className="scroll-hint monospace">[ SCROLL TO EXPLORE ]</div>
                </div>
            </div>

            <style>{`
        .hero {
          position: relative;
          height: 100vh;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-img-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        .hero-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 0 5%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        h1 {
          font-size: clamp(60px, 15vw, 180px);
          color: #fff;
          mix-blend-mode: difference;
        }
        .line {
          overflow: hidden;
        }
        span {
          display: inline-block;
        }
        .hero-footer {
          position: absolute;
          bottom: 40px;
          left: 40px;
          right: 40px;
          display: flex;
          justify-content: space-between;
          mix-blend-mode: difference;
          color: #fff;
        }
        .monospace {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 2px;
        }
      `}</style>
        </section>
    );
};

export default Hero;
