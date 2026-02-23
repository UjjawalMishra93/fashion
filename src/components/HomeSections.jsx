import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import lookbook1 from '../assets/lookbook1.png';
import lookbook2 from '../assets/lookbook2.png';
import craft from '../assets/craft.png';

gsap.registerPlugin(ScrollTrigger);

const Lookbook = () => {
  const scrollRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const pin = gsap.fromTo(scrollRef.current,
      { translateX: 0 },
      {
        translateX: "-200vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
        }
      }
    );
    return () => pin.kill();
  }, []);

  return (
    <section className="lookbook-outer" ref={triggerRef}>
      <div className="lookbook-inner" ref={scrollRef}>
        <div className="lookbook-section">
          <div className="lookbook-content">
            <h2 className="monospace">LOOKBOOK_01</h2>
            <div className="lookbook-img">
              <img src={lookbook1} alt="Look 1" />
            </div>
            <p className="monospace">NEON_REFLECTION_PARIS</p>
          </div>
        </div>
        <div className="lookbook-section">
          <div className="lookbook-content">
            <h2 className="monospace">LOOKBOOK_02</h2>
            <div className="lookbook-img">
              <img src={lookbook2} alt="Look 2" />
            </div>
            <p className="monospace">DESERT_DWELLER_SAHARA</p>
          </div>
        </div>
        <div className="lookbook-section">
          <div className="lookbook-content center">
            <h2 className="large-text">BEYOND_TRENDS</h2>
            <p className="monospace">A_COLLECTION_FOR_THE_TIMELESS</p>
          </div>
        </div>
      </div>
      <style>{`
        .lookbook-outer {
          overflow: hidden;
        }
        .lookbook-inner {
          display: flex;
          width: 300vw;
          height: 100vh;
        }
        .lookbook-section {
          width: 100vw;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 100px;
        }
        .lookbook-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-width: 800px;
        }
        .lookbook-img {
          width: 600px;
          height: 800px;
          overflow: hidden;
          background: #1a1a1a;
        }
        .lookbook-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .large-text {
          font-size: 10vw;
          line-height: 0.8;
          text-align: center;
        }
        @media (max-width: 900px) {
          .lookbook-img {
            width: 80vw;
            height: 60vh;
          }
        }
      `}</style>
    </section>
  );
};

const Craft = () => {
  return (
    <section className="craft section container">
      <div className="craft-grid">
        <div className="craft-img">
          <img src={craft} alt="Craftmanship" />
        </div>
        <div className="craft-text">
          <h2 className="monospace">THE_ART_OF_CRAFT</h2>
          <p>
            Every stitch is a signature. Our artisans in Paris combine
            traditional techniques with avant-garde vision to ensure that
            each piece is not just worn, but experienced.
          </p>
          <div className="craft-stats monospace">
            <div className="stat"><span>48_HOURS</span><span>PER_JACKET</span></div>
            <div className="stat"><span>100%_SILK</span><span>ORGANIC_ORIGIN</span></div>
          </div>
        </div>
      </div>
      <style>{`
        .craft-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
        }
        .craft-img {
          height: 600px;
          overflow: hidden;
        }
        .craft-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .craft-text h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 40px;
        }
        .craft-text p {
          font-size: 32px;
          line-height: 1.2;
          margin-bottom: 60px;
        }
        .craft-stats {
          display: flex;
          flex-direction: column;
          gap: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 40px;
        }
        .stat {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: rgba(255,255,255,0.6);
        }
        @media (max-width: 900px) {
          .craft-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}</style>
    </section>
  );
};

const TextMarquee = () => {
  return (
    <div className="marquee-wrapper">
      <div className="marquee-content">
        <span className="monospace">FASHION_HOUSE_COLLECTION_2026 // BEYOND_LIMITS // ARCHITECTURAL_FORM // SUSTAINABLE_CRAFT // </span>
        <span className="monospace">FASHION_HOUSE_COLLECTION_2026 // BEYOND_LIMITS // ARCHITECTURAL_FORM // SUSTAINABLE_CRAFT // </span>
      </div>
      <style>{`
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          background: #fff;
          color: #000;
          padding: 20px 0;
          white-space: nowrap;
          border-top: 1px solid #000;
          border-bottom: 1px solid #000;
        }
        .marquee-content {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
        .marquee-content span {
          font-size: 40px;
          font-weight: 800;
          padding-right: 50px;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const VisualManifesto = () => {
  const containerRef = useRef(null);
  const maskRef = useRef(null);

  useEffect(() => {
    const moveMask = (e) => {
      const { clientX, clientY } = e;
      const { left, top } = containerRef.current.getBoundingClientRect();
      gsap.to(maskRef.current, {
        x: clientX - left,
        y: clientY - top,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    const container = containerRef.current;
    container.addEventListener('mousemove', moveMask);
    return () => container.removeEventListener('mousemove', moveMask);
  }, []);

  return (
    <section className="manifesto" ref={containerRef}>
      <div className="manifesto-bg">
        <img src="/src/assets/manifesto.png" alt="Manifesto Background" />
      </div>
      <div className="manifesto-mask" ref={maskRef}></div>
      <div className="manifesto-content">
        <h2 className="monospace">THE_MANIFESTO</h2>
        <div className="manifesto-text">
          <span>STYLE</span>
          <span>IS</span>
          <span>A</span>
          <span>DIALOGUE</span>
        </div>
      </div>
      <style>{`
        .manifesto {
          position: relative;
          height: 100vh;
          width: 100%;
          overflow: hidden;
          background: #000;
          cursor: none;
        }
        .manifesto-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          filter: grayscale(100%) brightness(0.3);
        }
        .manifesto-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .manifesto-mask {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 2;
          mix-blend-mode: screen;
        }
        .manifesto-content {
          position: relative;
          z-index: 3;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .manifesto-content h2 {
          font-size: 14px;
          color: #fff;
          margin-bottom: 40px;
        }
        .manifesto-text {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 10vw;
          color: #fff;
          display: flex;
          flex-direction: column;
          line-height: 0.8;
          text-align: center;
        }
      `}</style>
    </section>
  );
};

export { Lookbook, Craft, TextMarquee, VisualManifesto };
