import React from 'react';
import Transition from '../components/Transition';
import Magnetic from '../components/Magnetic';

const Contact = () => {
  return (
    <div className="contact-page container">
      <div className="contact-container">
        <div className="contact-info">
          <h1 className="monospace">SAY_HELLO</h1>
          <div className="contact-links monospace">
            <div className="link-group">
              <span>EMAIL</span>
              <a href="mailto:hello@fashionhouse.com">HELLO@FASHIONHOUSE.COM</a>
            </div>
            <div className="link-group">
              <span>SOCIAL</span>
              <div className="socials">
                <a href="#">INSTAGRAM</a>
                <a href="#">TWITTER</a>
                <a href="#">VIMEO</a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form">
            <div className="input-group">
              <label className="monospace">NAME</label>
              <input type="text" placeholder="YOUR NAME" />
            </div>
            <div className="input-group">
              <label className="monospace">MESSAGE</label>
              <textarea placeholder="HOW CAN WE HELP?" rows="5"></textarea>
            </div>

            <Magnetic>
              <button type="submit" className="submit-btn monospace">
                SEND_MESSAGE
              </button>
            </Magnetic>
          </form>
        </div>
      </div>

      <section className="contact-depth section">
        <div className="faq-section">
          <h2 className="monospace">QUESTIONS</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3 className="monospace">DO_YOU_SHIP_INTERNATIONALLY?</h3>
              <p>Yes, we provide worldwide shipping via DHL Express. Delivery times vary between 3-7 business days.</p>
            </div>
            <div className="faq-item">
              <h3 className="monospace">CAN_I_VISIT_THE_STUDIO?</h3>
              <p>The studio is open for bespoke consultations by appointment only. Please email us to schedule a visit.</p>
            </div>
          </div>
        </div>

        <div className="location-section">
          <h2 className="monospace">OFFICE_P01</h2>
          <div className="location-info">
            <h3 className="monospace">PARIS_FRANCE</h3>
            <p>24 Bis, Rue de Seine, 75006 Paris</p>
            <p className="monospace">48.8542° N, 2.3364° E</p>
          </div>
        </div>
      </section>

      <style>{`
        .contact-page {
          padding-top: 150px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          width: 100%;
          padding-bottom: 100px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          margin-top: 100px;
        }
        .contact-info h1 {
          font-size: clamp(50px, 12vw, 150px);
          line-height: 0.8;
          margin-bottom: 60px;
        }
        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .link-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .link-group span {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        .link-group a {
          font-size: 18px;
          text-decoration: underline;
        }
        .socials {
          display: flex;
          gap: 20px;
        }
        .socials a {
          font-size: 12px;
          text-decoration: none;
          color: rgba(255,255,255,0.6);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding-bottom: 20px;
        }
        .input-group label {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        .input-group input, .input-group textarea {
          background: transparent;
          border: none;
          color: #fff;
          font-family: inherit;
          font-size: 18px;
          outline: none;
        }
        .submit-btn {
          align-self: flex-start;
          background: #fff;
          color: #000;
          border: none;
          padding: 20px 40px;
          font-size: 14px;
          cursor: pointer;
          border-radius: 50px;
          margin-top: 20px;
          transition: transform 0.3s;
        }
        .contact-depth {
          padding: 150px 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
        }
        .faq-section h2, .location-section h2 {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 60px;
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 60px;
        }
        .faq-item h3 {
          font-size: 16px;
          margin-bottom: 20px;
        }
        .faq-item p {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
          line-height: 1.5;
        }
        .location-info h3 {
          font-size: 40px;
          margin-bottom: 20px;
        }
        .location-info p {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
        }
        @media (max-width: 900px) {
          .contact-container, .contact-depth {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}</style>
    </div>
  );
};

export default Transition(Contact);
