import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import studioImg from '../assets/studio.png';
import team1 from '../assets/team1.png';
import fabric1 from '../assets/fabric1.png';
import fabric2 from '../assets/fabric2.png';
import Transition from '../components/Transition';

const Studio = () => {
  const imgRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(imgRef.current,
      { scale: 1.1, y: 50 },
      { scale: 1, y: 0, duration: 2, ease: 'power4.out' }
    );
  }, []);

  return (
    <div className="studio-page container">
      <div className="studio-header">
        <h1 className="monospace">THE_STUDIO</h1>
        <p className="monospace">LOCATED_IN_PARIS</p>
      </div>

      <div className="studio-hero">
        <div className="studio-img-wrapper" ref={imgRef}>
          <img src={studioImg} alt="Studio Interior" />
        </div>
      </div>

      <div className="studio-content">
        <div className="studio-text-section">
          <h2 className="monospace">SPACE_AND_CRAFT</h2>
          <p>
            Our Paris studio is more than an office; it is a sanctuary of design.
            Housed in a converted industrial warehouse with concrete finishes and
            minimalist curation, it serves as the birthplace of every collection.
          </p>
        </div>
        <div className="studio-details monospace">
          <div className="detail-item">
            <span>FOUNDED</span>
            <span>2021</span>
          </div>
          <div className="detail-item">
            <span>TEAM</span>
            <span>12_CREATIVES</span>
          </div>
          <div className="detail-item">
            <span>LOCATION</span>
            <span>RUE_DE_SEINE</span>
          </div>
        </div>
      </div>

      <section className="studio-philosophy section">
        <div className="philosophy-container">
          <h2 className="monospace">OUR_CORE_VALUES</h2>
          <div className="values-list">
            <div className="value-item">
              <span className="monospace">01</span>
              <h3>RADICAL_TRANSPARENCY</h3>
              <p>We believe in showing the raw process, from the first sketch to the final seam.</p>
            </div>
            <div className="value-item">
              <span className="monospace">02</span>
              <h3>ARCHITECTURAL_SOUL</h3>
              <p>Every garment is a structure designed to inhabit space and time with grace.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-services section">
        <h2 className="monospace">SERVICES_DEPTH</h2>
        <div className="services-grid">
          <div className="service-card">
            <span className="monospace">01</span>
            <h3>BESPOKE_TAILORING</h3>
            <p>Individualized silhouettes crafted to your exact specifications, merging architectural precision with comfort.</p>
          </div>
          <div className="service-card">
            <span className="monospace">02</span>
            <h3>ART_DIRECTION</h3>
            <p>Complete visual storytelling for brands that demand a sophisticated and minimalist aesthetic.</p>
          </div>
          <div className="service-card">
            <span className="monospace">03</span>
            <h3>TEXTILE_INNOVATION</h3>
            <p>Research and development of sustainable, high-tech fabrics that redefine the future of apparel.</p>
          </div>
        </div>
      </section>

      <section className="studio-lab section">
        <h2 className="monospace">THE_LABORATORY</h2>
        <div className="lab-grid">
          <div className="lab-card">
            <div className="lab-img">
              <img src={fabric1} alt="Fabric Detail 1" />
            </div>
            <div className="lab-overlay monospace">MACRO_TEXTURE_ANALYSIS</div>
          </div>
          <div className="lab-card">
            <div className="lab-img">
              <img src={fabric2} alt="Fabric Detail 2" />
            </div>
            <div className="lab-overlay monospace">FLUID_MOTION_STUDY</div>
          </div>
        </div>
      </section>

      <section className="studio-team section">
        <h2 className="monospace">THE_CREATIVES</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="team-img">
              <img src={team1} alt="Team Leader" />
            </div>
            <div className="team-info">
              <h3 className="monospace">ELARA_VANCE</h3>
              <p className="monospace">FOUNDER_&_CREATIVE_DIRECTOR</p>
            </div>
          </div>
          <div className="team-member">
            <div className="team-img placeholder">
              <span className="monospace">IMAGE_REDACTED</span>
            </div>
            <div className="team-info">
              <h3 className="monospace">MARCUS_CHEN</h3>
              <p className="monospace">HEAD_OF_ATELIER</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .studio-page {
          padding-top: 150px;
          min-height: 100vh;
        }
        .studio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
        }
        .studio-header h1 {
          font-size: clamp(40px, 10vw, 100px);
          line-height: 0.8;
          margin: 0;
        }
        .studio-header p {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }
        .studio-hero {
          width: 100%;
          height: 70vh;
          overflow: hidden;
          background: #1a1a1a;
          margin-bottom: 100px;
        }
        .studio-img-wrapper {
          width: 100%;
          height: 100%;
        }
        .studio-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .studio-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 100px;
          padding-bottom: 100px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .studio-text-section h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 30px;
        }
        .studio-text-section p {
          font-size: 28px;
          line-height: 1.3;
        }
        .studio-details {
          display: flex;
          flex-direction: column;
          gap: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 40px;
        }
        .detail-item {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .studio-philosophy {
          padding: 150px 0;
          background: #fff;
          color: #000;
        }
        .philosophy-container h2 {
          font-size: 14px;
          margin-bottom: 80px;
        }
        .values-list {
          display: flex;
          flex-direction: column;
          gap: 100px;
        }
        .value-item {
          display: flex;
          align-items: flex-start;
          gap: 100px;
        }
        .value-item span {
          font-size: 12px;
          color: rgba(0,0,0,0.4);
        }
        .value-item h3 {
          font-size: 8vw;
          line-height: 0.8;
          flex: 1;
        }
        .value-item p {
          max-width: 300px;
          font-size: 14px;
          line-height: 1.5;
        }
        .studio-services {
          padding: 150px 0;
        }
        .studio-services h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 60px;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }
        .service-card {
           border: 1px solid rgba(255,255,255,0.1);
           padding: 40px;
           display: flex;
           flex-direction: column;
           gap: 20px;
           transition: background 0.3s;
        }
        .service-card:hover {
          background: rgba(255,255,255,0.02);
        }
        .service-card span {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        .service-card h3 {
          font-size: 20px;
          letter-spacing: -0.5px;
        }
        .service-card p {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
          line-height: 1.5;
        }
        .studio-lab {
          padding: 150px 0;
        }
        .studio-lab h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 60px;
        }
        .lab-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .lab-card {
          position: relative;
          height: 60vh;
          overflow: hidden;
          background: #1a1a1a;
        }
        .lab-img {
          width: 100%;
          height: 100%;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .lab-card:hover .lab-img {
          transform: scale(1.1);
        }
        .lab-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .lab-overlay {
          position: absolute;
          bottom: 20px;
          left: 20px;
          font-size: 10px;
          letter-spacing: 2px;
          color: #fff;
          mix-blend-mode: difference;
        }
        .studio-team h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 60px;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 80px;
          padding-bottom: 150px;
        }
        .team-img {
          width: 100%;
          aspect-ratio: 4/5;
          overflow: hidden;
          background: #1a1a1a;
          margin-bottom: 30px;
        }
        .team-img.placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0d0d0d;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .team-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .team-info h3 {
          font-size: 20px;
          margin-bottom: 5px;
        }
        .team-info p {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        @media (max-width: 900px) {
          .studio-content, .services-grid, .team-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}</style>
    </div>
  );
};

export default Transition(Studio);
