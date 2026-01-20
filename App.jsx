import React from 'react';
import Calculator from './Calculator';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#282c34',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Calculator />
    </div>
  );
}

export default App;
