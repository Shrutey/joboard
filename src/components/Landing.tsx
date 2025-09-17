// src/components/Landing.tsx
import React from 'react';

const Landing = ({ onContinue }: { onContinue: () => void }) => {
  return (
    <>
      <style>{`
        .landing-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #2296f3 0%, #87cefa 100%);
          color: white;
          text-align: center;
          padding: 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .landing-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 8px rgba(0,0,0,0.3);
        }

        .landing-quote {
          font-size: 1.5rem;
          font-style: italic;
          max-width: 600px;
          margin-bottom: 2rem;
          text-shadow: 1px 1px 6px rgba(0,0,0,0.2);
          line-height: 1.4;
        }

        .landing-author {
          font-size: 1rem;
          margin-bottom: 3rem;
          font-weight: 600;
          color: #d0e9ff;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.15);
        }

        .landing-button {
          background-color: white;
          color: #2296f3;
          border: none;
          border-radius: 40px;
          padding: 0.8rem 3rem;
          font-size: 1.2rem;
          font-weight: 600;
          box-shadow: 0 6px 12px rgba(34, 150, 243, 0.4);
          cursor: pointer;
          transition: all 0.3s ease;
          user-select: none;
        }

        .landing-button:hover {
          background-color: #1a75d1;
          color: white;
          box-shadow: 0 10px 18px rgba(26, 117, 209, 0.6);
          transform: translateY(-3px);
        }

        @media (max-width: 600px) {
          .landing-title {
            font-size: 2.2rem;
          }
          .landing-quote {
            font-size: 1.2rem;
          }
          .landing-button {
            width: 80%;
            padding: 0.8rem 1rem;
            font-size: 1rem;
          }
        }
      `}</style>
      <section className="landing-container" role="main" aria-label="Welcome landing page">
        <h1 className="landing-title">Welcome to JobBoard</h1>
        <p className="landing-quote">
          “Opportunities don’t happen. You create them.”
        </p>
        <p className="landing-author">– Chris Grosser</p>
        <button className="landing-button" onClick={onContinue} aria-label="Get Started">
          Get Started
        </button>
      </section>
    </>
  );
};

export default Landing;
