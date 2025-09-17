// src/components/ProfileForm.tsx
import React, { useState } from 'react';

type ProfileFormProps = {
  onSubmit: () => void; // Add this prop type
};

const countries = ['Nigeria', 'India', 'Australia', 'Canada', 'USA', 'UK', 'Sri Lanka'] as const;
type Country = typeof countries[number];

const states: Record<Country, string[]> = {
  Nigeria: ['Fct', 'Lagos', 'Kano'],
  India: ['Maharashtra', 'Telangana', 'Karnataka'],
  Australia: ['NSW', 'VIC', 'QLD'],
  Canada: ['Ontario', 'Quebec'],
  USA: ['California', 'New York'],
  UK: ['England', 'Scotland'],
  'Sri Lanka': ['Western', 'Central'],
};

// Updated component definition with props
const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    img: '',
    email: '',
    website: '',
    linkedin: '',
    github: '',
    jobTitle: '',
    city: '',
    state: '',
    country: '',
  });
  const [savedJson, setSavedJson] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save the form data as JSON string locally
    setSavedJson(JSON.stringify(formData, null, 2));

    // Call the external onSubmit callback
    if (onSubmit) {
      onSubmit();
    }

    alert('Profile data saved! Scroll down to see JSON.');
  };

  return (
    <>
      <style>{`
        .form-container {
          max-width: 500px;
          margin: 2rem auto;
          padding: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(34, 150, 243, 0.2);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2296f3;
        }
        .form-container h2 {
          text-align: center;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }
        form > label {
          display: block;
          margin-bottom: 0.25rem;
          font-weight: 600;
        }
        input, select {
          width: 100%;
          padding: 0.7rem;
          margin-bottom: 1rem;
          border: 2px solid #2296f3;
          border-radius: 8px;
          font-size: 1rem;
          color: #2296f3;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.3s ease;
        }
        input:focus, select:focus {
          border-color: #1764c0;
          box-shadow: 0 0 8px #1764c0;
        }
        button {
          width: 100%;
          padding: 0.8rem;
          background-color: #2296f3;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          border: none;
          border-radius: 40px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          user-select: none;
        }
        button:hover {
          background-color: #1764c0;
        }
        pre {
          background-color: #f5faff;
          border-radius: 8px;
          padding: 1rem;
          margin-top: 2rem;
          overflow-x: auto;
          box-shadow: 0 4px 12px rgba(34, 150, 243, 0.15);
          color: #0b3c91;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
      `}</style>

      <section className="form-container" role="main" aria-label="User profile entry form">
        <h2>Profile Entry Form</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Full Name *</label>
          <input name="name" id="name" value={formData.name} onChange={handleChange} required />

          <label htmlFor="img">Profile Image URL *</label>
          <input name="img" id="img" type="url" value={formData.img} onChange={handleChange} required />

          <label htmlFor="email">Email *</label>
          <input
            name="email"
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="jobTitle">Job Title *</label>
          <input name="jobTitle" id="jobTitle" value={formData.jobTitle} onChange={handleChange} required />

          <label htmlFor="city">City *</label>
          <input name="city" id="city" value={formData.city} onChange={handleChange} required />

          <label htmlFor="country">Country *</label>
          <select name="country" id="country" value={formData.country} onChange={handleChange} required>
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label htmlFor="state">State/Province *</label>
          <select
            name="state"
            id="state"
            value={formData.state}
            onChange={handleChange}
            required
            disabled={!formData.country}
          >
            <option value="">Select State/Province</option>
            {(formData.country && states[formData.country as Country]
              ? states[formData.country as Country]
              : []
            ).map((s: string) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <label htmlFor="website">Website</label>
          <input name="website" id="website" type="url" value={formData.website} onChange={handleChange} />

          <label htmlFor="linkedin">LinkedIn URL</label>
          <input name="linkedin" id="linkedin" type="url" value={formData.linkedin} onChange={handleChange} />

          <label htmlFor="github">GitHub URL</label>
          <input name="github" id="github" type="url" value={formData.github} onChange={handleChange} />

          <button type="submit">Submit</button>
        </form>

        {savedJson && (
          <>
            <h3>Saved Profile JSON</h3>
            <pre>{savedJson}</pre>
          </>
        )}
      </section>
    </>
  );
};

export default ProfileForm;
