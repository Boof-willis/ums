import { useState, useEffect, useRef } from 'react';

const COMPLETED_LINES = [
  '✓ Estimate confirmed — $850',
  '✓ Move date locked — March 15, 2026',
  '✓ Crew briefed on floor plan',
];

const MESSAGES = [
  '▸ Crew assigned: Team Alpha — Joshua & Danny',
  '▸ Packing complete: 47 boxes, 3 furniture wraps',
  '▸ Loading verified: all items on manifest',
  '▸ In transit: Orem → Salt Lake City (34 mi)',
  '▸ Delivery confirmed: 0 items damaged',
];

const CHAR_DELAY = 35;
const PAUSE_AFTER_COMPLETE = 2000;

export default function FeatureTypewriter() {
  const [messageIdx, setMessageIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isTyping) return;

    const currentMessage = MESSAGES[messageIdx];

    if (charIdx < currentMessage.length) {
      timerRef.current = setTimeout(() => {
        setCharIdx(prev => prev + 1);
      }, CHAR_DELAY);
    } else {
      timerRef.current = setTimeout(() => {
        setIsTyping(false);
        setTimeout(() => {
          setMessageIdx(prev => (prev + 1) % MESSAGES.length);
          setCharIdx(0);
          setIsTyping(true);
        }, 100);
      }, PAUSE_AFTER_COMPLETE);
    }

    return () => clearTimeout(timerRef.current);
  }, [charIdx, messageIdx, isTyping]);

  const displayedText = MESSAGES[messageIdx].slice(0, charIdx);

  return (
    <div
      style={{
        background: '#1B2A4A',
        borderRadius: 14,
        padding: '16px 18px',
        minHeight: 170,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '"JetBrains Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 14,
          paddingBottom: 10,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#34D399',
            display: 'inline-block',
            animation: 'tw-pulse 2s ease-in-out infinite',
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: 10,
            color: 'rgba(255, 255, 255, 0.45)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Live Feed
        </span>
      </div>

      {/* Completed static lines */}
      <div style={{ marginBottom: 8 }}>
        {COMPLETED_LINES.map((line, i) => (
          <p
            key={i}
            style={{
              margin: '0 0 3px',
              fontSize: 11,
              color: 'rgba(255, 255, 255, 0.25)',
              lineHeight: 1.5,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Typing line */}
      <div style={{ marginTop: 'auto' }}>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: '#C4A265',
            lineHeight: 1.6,
            minHeight: '1.6em',
            wordBreak: 'break-word',
          }}
        >
          {displayedText}
          <span
            style={{
              display: 'inline-block',
              width: 2,
              height: '1em',
              background: '#C4A265',
              marginLeft: 1,
              verticalAlign: 'text-bottom',
              animation: 'tw-blink 1s step-end infinite',
            }}
          />
        </p>
      </div>

      <style>{`
        @keyframes tw-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes tw-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
