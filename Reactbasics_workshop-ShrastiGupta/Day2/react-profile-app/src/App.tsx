import React from 'react';
import ProfileCard from './components/ProfileCard';

const App: React.FC = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>👤 Mini Profile Card App</h1>

      <ProfileCard name="Shrasti Gupta" age={24} email="shrasti@example.com">
        Shrasti is a frontend developer who loves interactive UIs.
      </ProfileCard>
    </div>
  );
};

export default App;
