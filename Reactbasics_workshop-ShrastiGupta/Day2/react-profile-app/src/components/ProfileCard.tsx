import React, { useState } from 'react';
import type { ReactNode } from 'react';

type ProfileCardProps = {
  name: string;
  age: number;
  email: string;
  children: ReactNode;
};

const ProfileCard: React.FC<ProfileCardProps> = ({ name, age, email, children }) => {
  const [showBio, setShowBio] = useState<boolean>(false);

  const toggleBio = () => setShowBio(prev => !prev);

  return (
    <div style={cardStyle}>
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>
      <button onClick={toggleBio} style={buttonStyle}>
        {showBio ? 'Hide Bio' : 'Show Bio'}
      </button>
      {showBio && <p style={{ marginTop: '1rem' }}>{children}</p>}
    </div>
  );
};

const cardStyle: React.CSSProperties = {
  border: '1px solid #ccc',
  padding: '1rem',
  borderRadius: '10px',
  maxWidth: '300px',
  backgroundColor: '#fdfdfd',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  marginBottom: '1.5rem',
};

const buttonStyle: React.CSSProperties = {
  marginTop: '1rem',
  padding: '0.5rem 1rem',
  border: 'none',
  backgroundColor: '#007BFF',
  color: '#fff',
  borderRadius: '5px',
  cursor: 'pointer',
};

export default ProfileCard;