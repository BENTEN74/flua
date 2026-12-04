import React, { useState } from 'react'
import GlobeSimple from './components/GlobeSimple.jsx'

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null)

  return (
    <div style={{ 
      width: '100%', 
      height: '100vh',
      background: '#0a0a0a',
      overflow: 'hidden'
    }}>
      <h1 style={{ 
        position: 'absolute', 
        top: 20, 
        left: 20, 
        zIndex: 10,
        fontSize: '24px',
        color: '#fff',
        margin: 0
      }}>
        Flua - 世界花卉
      </h1>
      
      <GlobeSimple onSelectRegion={setSelectedRegion} />
      
      {selectedRegion && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          background: 'rgba(0,0,0,0.8)',
          padding: '20px',
          borderRadius: '10px',
          color: 'white',
          border: '1px solid #333'
        }}>
          <h2 style={{ margin: 0, fontSize: '18px' }}>Región: {selectedRegion}</h2>
          <p style={{ margin: '10px 0 0 0', color: '#aaa' }}>Próximamente: flores de esta zona</p>
        </div>
      )}
    </div>
  )
}

export default App
