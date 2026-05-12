import React from 'react';

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1>Starter Kit Project</h1>
      <p>Your website is ready. Edit <code>src/app/page.tsx</code> to get started!</p>
    </main>
  );
}
