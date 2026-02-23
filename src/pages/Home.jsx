import React from 'react';
import Hero from '../components/Hero';
import Collection from '../components/Collection';
import { Lookbook, Craft, TextMarquee, VisualManifesto } from '../components/HomeSections';
import Transition from '../components/Transition';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <TextMarquee />
      <Collection />
      <Lookbook />
      <VisualManifesto />
      <Craft />

      <section className="about container">
        <div className="about-content">
          <h2 className="monospace">OUR_PHILOSOPHY</h2>
          <p>
            We believe in the intersection of architectural precision and fluid movement.
            Every piece is a testament to the dialogue between form and function.
          </p>
        </div>
      </section>

      <style>{`
        .home-page {
          width: 100%;
        }
        .about {
          padding: 200px 0;
          display: flex;
          justify-content: flex-end;
        }
        .about-content {
          max-width: 600px;
        }
        .about-content h2 {
          font-size: 12px;
          margin-bottom: 20px;
          color: rgba(255,255,255,0.4);
        }
        .about-content p {
          font-size: 32px;
          line-height: 1.2;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default Transition(Home);
