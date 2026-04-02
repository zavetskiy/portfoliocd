import { useRef, useState, useCallback } from 'react';

export default function LogoCD({ className, size = 'header' }) {
  const ref = useRef(null);
  const [hue, setHue] = useState(195);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const newHue = Math.round(((angle * 180) / Math.PI + 360) % 360);
    setHue(newHue);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHue(195);
  }, []);

  return (
    <span
      ref={ref}
      className={className}
      style={{ '--logo-hue': hue }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {size === 'header' ? 'CD' : 'CD'}
    </span>
  );
}
