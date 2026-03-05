import { useState, useEffect } from 'react';

const CARDS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 1L12.39 6.26L18.18 7.27L14.09 11.74L14.81 17.61L10 15.27L5.19 17.61L5.91 11.74L1.82 7.27L7.61 6.26L10 1Z" stroke="#C4A265" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <path d="M10 4L11.45 7.18L14.91 7.82L12.45 10.48L12.91 14L10 12.58L7.09 14L7.55 10.48L5.09 7.82L8.55 7.18L10 4Z" fill="#C4A265" opacity="0.25" />
      </svg>
    ),
    label: 'Background Checked',
    sublabel: 'Every employee verified',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2L11.5 7H17L12.5 10L14 15L10 12L6 15L7.5 10L3 7H8.5L10 2Z" fill="#C4A265" opacity="0.2" stroke="#C4A265" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Crew Leader Training',
    sublabel: 'Promoted before first job',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="8" stroke="#C4A265" strokeWidth="1.5" />
        <path d="M6.5 10L9 12.5L14 7.5" stroke="#C4A265" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Drug Tested',
    sublabel: 'Zero tolerance policy',
  },
];

const POSITIONS = [
  { y: 0, scale: 1, opacity: 1, z: 30 },
  { y: 8, scale: 0.96, opacity: 0.7, z: 20 },
  { y: 16, scale: 0.92, opacity: 0.4, z: 10 },
];

export default function FeatureShuffler() {
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrder(prev => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'relative', height: 180, width: '100%' }}>
      {order.map((cardIdx, posIdx) => {
        const pos = POSITIONS[posIdx];
        const card = CARDS[cardIdx];
        return (
          <div
            key={cardIdx}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              transform: `translateY(${pos.y}px) scale(${pos.scale})`,
              opacity: pos.opacity,
              zIndex: pos.z,
              transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transformOrigin: 'top center',
            }}
          >
            <div
              style={{
                background: '#ffffff',
                border: '1px solid rgba(43, 43, 43, 0.1)',
                borderRadius: 16,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 2px 12px rgba(27, 42, 74, 0.06)',
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'rgba(196, 162, 101, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </div>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    color: '#2B2B2B',
                    lineHeight: 1.3,
                  }}
                >
                  {card.label}
                </p>
                <p
                  style={{
                    margin: '2px 0 0',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 11,
                    color: 'rgba(43, 43, 43, 0.5)',
                    letterSpacing: '0.04em',
                    lineHeight: 1.4,
                  }}
                >
                  {card.sublabel}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
