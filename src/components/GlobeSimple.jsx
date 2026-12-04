import React, { useState } from 'react'

function GlobeSimple({ onSelectRegion }) {
  const [rotation, setRotation] = useState(0)

  const regions = [
    { name: 'Europa', top: '30%', left: '50%', color: '#4a9eff' },
    { name: 'Asia', top: '35%', left: '65%', color: '#ff6b6b' },
    { name: 'África', top: '55%', left: '52%', color: '#ffd93d' },
    { name: 'América', top: '40%', left: '25%', color: '#6bcf7f' },
    { name: 'Oceanía', top: '70%', left: '75%', color: '#c44dff' },
  ]

  return (
    <div style={{
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 30% 30%, #1a472a, #0a2818)',
      position: 'relative',
      margin: '100px auto',
      boxShadow: '0 0 50px rgba(0,0,0,0.5), inset 0 0 30px rgba(0,0,0,0.3)',
      border: '2px solid #2d5a3d'
    }}>
      {regions.map((region) => (
        <div
          key={region.name}
          onClick={() => onSelectRegion(region.name)}
          style={{
            position: 'absolute',
            top: region.top,
            left: region.left,
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: region.color,
            cursor: 'pointer',
            boxShadow: `0 0 10px ${region.color}`,
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.5)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
      ))}
      <div style={{
        position: 'absolute',
        bottom: '-40px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#888',
        fontSize: '14px'
      }}>
        Haz clic en un punto de luz
      </div>
    </div>
  )
}

export default GlobeSimple
