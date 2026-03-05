import { useState, useEffect, useRef, useCallback } from 'react';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const TARGET_DAY = 3; // Wednesday

const PHASES = {
  IDLE: 0,
  CURSOR_ENTER: 1,
  MOVE_TO_DAY: 2,
  CLICK_DAY: 3,
  MOVE_TO_BUTTON: 4,
  CLICK_BUTTON: 5,
  CONFIRMED: 6,
  RESET: 7,
};

const TIMING = {
  [PHASES.IDLE]: 400,
  [PHASES.CURSOR_ENTER]: 600,
  [PHASES.MOVE_TO_DAY]: 800,
  [PHASES.CLICK_DAY]: 600,
  [PHASES.MOVE_TO_BUTTON]: 700,
  [PHASES.CLICK_BUTTON]: 500,
  [PHASES.CONFIRMED]: 1800,
  [PHASES.RESET]: 300,
};

const CursorSVG = ({ style }) => (
  <svg
    width="20"
    height="24"
    viewBox="0 0 20 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      position: 'absolute',
      pointerEvents: 'none',
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))',
      ...style,
    }}
  >
    <path
      d="M1 1L1 18.5L5.5 14.5L9 22L12 20.5L8.5 13H15L1 1Z"
      fill="#2B2B2B"
      stroke="white"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export default function FeatureScheduler() {
  const [phase, setPhase] = useState(PHASES.IDLE);
  const containerRef = useRef(null);
  const dayRefs = useRef([]);
  const buttonRef = useRef(null);
  const timeoutRef = useRef(null);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [dayHighlight, setDayHighlight] = useState(false);
  const [dayPressed, setDayPressed] = useState(false);
  const [buttonHighlight, setButtonHighlight] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const getElementCenter = useCallback((el) => {
    if (!el || !containerRef.current) return { x: 0, y: 0 };
    const containerRect = containerRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    return {
      x: elRect.left - containerRect.left + elRect.width / 2,
      y: elRect.top - containerRect.top + elRect.height / 2,
    };
  }, []);

  useEffect(() => {
    const advancePhase = () => {
      setPhase(prev => {
        const next = prev >= PHASES.RESET ? PHASES.IDLE : prev + 1;
        return next;
      });
    };

    switch (phase) {
      case PHASES.IDLE: {
        setCursorVisible(false);
        setDayHighlight(false);
        setDayPressed(false);
        setButtonHighlight(false);
        setButtonPressed(false);
        setConfirmed(false);
        const container = containerRef.current;
        if (container) {
          const rect = container.getBoundingClientRect();
          setCursorPos({ x: rect.width + 10, y: rect.height + 10 });
        }
        break;
      }
      case PHASES.CURSOR_ENTER: {
        setCursorVisible(true);
        const container = containerRef.current;
        if (container) {
          setCursorPos({ x: container.offsetWidth * 0.7, y: container.offsetHeight * 0.5 });
        }
        break;
      }
      case PHASES.MOVE_TO_DAY: {
        const dayEl = dayRefs.current[TARGET_DAY];
        if (dayEl) {
          const center = getElementCenter(dayEl);
          setCursorPos({ x: center.x + 4, y: center.y + 4 });
        }
        break;
      }
      case PHASES.CLICK_DAY: {
        setDayPressed(true);
        setTimeout(() => setDayPressed(false), 150);
        setDayHighlight(true);
        break;
      }
      case PHASES.MOVE_TO_BUTTON: {
        const btnEl = buttonRef.current;
        if (btnEl) {
          const center = getElementCenter(btnEl);
          setCursorPos({ x: center.x + 4, y: center.y + 4 });
        }
        break;
      }
      case PHASES.CLICK_BUTTON: {
        setButtonPressed(true);
        setTimeout(() => setButtonPressed(false), 150);
        setButtonHighlight(true);
        break;
      }
      case PHASES.CONFIRMED: {
        setConfirmed(true);
        setCursorVisible(false);
        break;
      }
      case PHASES.RESET: {
        break;
      }
    }

    timeoutRef.current = setTimeout(advancePhase, TIMING[phase]);
    return () => clearTimeout(timeoutRef.current);
  }, [phase, getElementCenter]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        borderRadius: 14,
        padding: '16px 14px',
        background: '#ffffff',
        border: '1px solid rgba(43, 43, 43, 0.08)',
        overflow: 'hidden',
        minHeight: 170,
      }}
    >
      {/* Month label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 600,
            color: '#1B2A4A',
          }}
        >
          March 2026
        </span>
        <span
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 10,
            color: 'rgba(43, 43, 43, 0.4)',
            letterSpacing: '0.08em',
          }}
        >
          WEEK 11
        </span>
      </div>

      {/* Day headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 3,
          marginBottom: 4,
        }}
      >
        {DAYS.map((d, i) => (
          <div
            key={`header-${i}`}
            style={{
              textAlign: 'center',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 10,
              color: 'rgba(43, 43, 43, 0.35)',
              padding: '4px 0',
              letterSpacing: '0.05em',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 3,
          marginBottom: 14,
        }}
      >
        {DAYS.map((_, i) => {
          const dayNum = 8 + i;
          const isTarget = i === TARGET_DAY;
          const isHighlighted = isTarget && dayHighlight;
          const isPressed = isTarget && dayPressed;

          return (
            <div
              key={`day-${i}`}
              ref={el => (dayRefs.current[i] = el)}
              style={{
                textAlign: 'center',
                padding: '8px 0',
                borderRadius: 8,
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 13,
                fontWeight: isHighlighted ? 600 : 500,
                color: isHighlighted ? '#ffffff' : '#2B2B2B',
                background: isHighlighted ? '#C4A265' : 'rgba(250, 248, 245, 0.8)',
                border: `1px solid ${isHighlighted ? '#C4A265' : 'rgba(43, 43, 43, 0.06)'}`,
                transform: isPressed ? 'scale(0.92)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                cursor: 'default',
                userSelect: 'none',
              }}
            >
              {dayNum}
            </div>
          );
        })}
      </div>

      {/* Book button */}
      <button
        ref={buttonRef}
        type="button"
        style={{
          width: '100%',
          padding: '10px 0',
          borderRadius: 10,
          border: 'none',
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'default',
          color: buttonHighlight ? '#ffffff' : '#1B2A4A',
          background: buttonHighlight ? '#C4A265' : 'rgba(27, 42, 74, 0.06)',
          transform: buttonPressed ? 'scale(0.96)' : 'scale(1)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {confirmed ? 'Confirmed ✓' : 'Book Move'}
      </button>

      {/* Animated cursor */}
      <CursorSVG
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          opacity: cursorVisible ? 1 : 0,
          transition: `left 0.7s cubic-bezier(0.4, 0, 0.2, 1),
                       top 0.7s cubic-bezier(0.4, 0, 0.2, 1),
                       opacity 0.3s ease`,
          zIndex: 50,
        }}
      />
    </div>
  );
}
