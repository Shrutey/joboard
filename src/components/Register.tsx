// src/components/Register.tsx
import React from 'react';

type RegisterProps = {
  onRegister: () => void;
  onToggleLogin: () => void;
};

const Register: React.FC<RegisterProps> = ({ onRegister, onToggleLogin }) => {
  return (
    <>
      <style>{`
        .auth-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #2296f3 0%, #87cefa 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: white;
          padding: 1rem;
        }

        .auth-form {
          background: white;
          color: #2296f3;
          border-radius: 12px;
          padding: 2rem 3rem;
          box-shadow: 0 8px 24px rgba(34, 150, 243, 0.3);
          width: 100%;
          max-width: 400px;
        }

        .auth-form h2 {
          margin-bottom: 1.5rem;
          font-weight: 700;
          text-align: center;
          color: #2296f3;
        }

        .auth-form input {
          width: 100%;
          padding: 0.8rem 1rem;
          margin-bottom: 1.2rem;
          border: 2px solid #2296f3;
          border-radius: 8px;
          font-size: 1rem;
          color: #2296f3;
          outline: none;
          transition: border-color 0.3s ease;
        }
        .auth-form input:focus {
          border-color: #1764c0;
          box-shadow: 0 0 8px #1764c0;
        }

        .auth-form button {
          width: 100%;
          padding: 0.8rem 1rem;
          background-color: #2296f3;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          border: none;
          border-radius: 40px;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(34, 150, 243, 0.5);
          transition: background-color 0.3s ease;
          user-select: none;
        }
        .auth-form button:hover {
          background-color: #1764c0;
          box-shadow: 0 8px 20px rgba(23, 100, 192, 0.7);
          transform: translateY(-2px);
        }

        .toggle-login {
          margin-top: 1rem;
          font-size: 0.9rem;
          color: #1764c0;
          cursor: pointer;
          text-align: center;
          user-select: none;
        }
        .toggle-login:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .auth-form {
            padding: 1.5rem 2rem;
          }
          .auth-form button {
            font-size: 1rem;
          }
        }
      `}</style>

      <div className="auth-container" role="main" aria-label="Register page">
        <form
          className="auth-form"
          onSubmit={e => {
            e.preventDefault();
            onRegister();
          }}
          noValidate
        >
          <h2>Register</h2>
          <input
            type="text"
            placeholder="Full Name"
            required
            aria-label="Full Name"
          />
          <input
            type="email"
            placeholder="Email"
            required
            aria-label="Email"
          />
          <input
            type="password"
            placeholder="Password"
            required
            aria-label="Password"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            required
            aria-label="Confirm Password"
          />
          <button type="submit" aria-label="Register button">
            Register
          </button>
        </form>

        <div className="toggle-login" onClick={onToggleLogin} role="button" tabIndex={0} onKeyPress={e => { if (e.key === 'Enter') onToggleLogin(); }}>
          Already have an account? Login here.
        </div>
      </div>
    </>
  );
};

export default Register;
