import { useEffect, useRef, useState } from 'react';

const NeonCursor = () => {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [clickEffect, setClickEffect] = useState(null); // {x, y, radius}

  useEffect(() => {
    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const onMouseDown = (e) => {
      setClickEffect({ x: e.clientX, y: e.clientY, radius: 0 });
      const expand = setInterval(() => {
        setClickEffect(prev => {
          if (!prev) return null;
          const newRadius = prev.radius + 3;
          if (newRadius > 40) {
            clearInterval(expand);
            return null;
          }
          return { ...prev, radius: newRadius };
        });
      }, 16);
      return () => clearInterval(expand);
    };

    const checkHover = (e) => {
      const interactive = e.target.matches(
        'a, button, [role="button"], input, textarea, select, .hover-enabled'
      );
      setIsHovering(interactive);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseenter', checkHover, true);
    document.addEventListener('mouseleave', checkHover, true);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseenter', checkHover, true);
      document.removeEventListener('mouseleave', checkHover, true);
    };
  }, []);

  // Simplified trail style
  const trailStyle = {
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, rgba(249,115,22,0.03) 0%, transparent 70%)',
    transition: 'transform 0.3s ease-out',
  };

  // Cursor base style
  const cursorBaseStyle = {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9999,
    mixBlendMode: 'difference',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease',
  };

  // Hover-modified cursor style
  const cursorHoverStyle = {
    ...cursorBaseStyle,
    width: '12px',
    height: '12px',
    background: 'rgba(249,115,22,0.8)',
    boxShadow: '0 0 15px rgba(249,115,22,0.6), 0 0 25px rgba(249,115,22,0.4)',
  };

  // Normal cursor style
  const cursorNormalStyle = {
    ...cursorBaseStyle,
    background: 'rgba(249,115,22,0.6)',
    boxShadow: '0 0 8px rgba(249,115,22,0.4)',
  };

  // Click ripple style
  const clickRippleStyle = clickEffect
    ? {
        position: 'fixed',
        left: clickEffect.x - clickEffect.radius,
        top: clickEffect.y - clickEffect.radius,
        width: clickEffect.radius * 2,
        height: clickEffect.radius * 2,
        borderRadius: '50%',
        border: '1px solid rgba(249,115,22,0.4)',
        pointerEvents: 'none',
        zIndex: 9998,
        transformOrigin: 'center',
        animation: 'rippleFade 0.4s ease-out forwards',
      }
    : null;

  return (
    <>
      <div
        ref={trailRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[98]"
        style={trailStyle}
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[99]"
        style={isHovering ? cursorHoverStyle : cursorNormalStyle}
      />
      {clickRippleStyle && (
        <div style={clickRippleStyle}>
          <style>{`
            @keyframes rippleFade {
              to { opacity: 0; transform: scale(1.5); }
            }
          `}</style>
        </div>
      )}
    </>
  );
};

export default NeonCursor;