import { useRef, useState, useCallback } from 'react';

export default function HeroAvatarCD() {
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
    <div
      ref={ref}
      className="hero-avatar"
      style={{ '--logo-hue': hue }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="avatar-ring avatar-ring--interactive" />
      <div className="avatar-core avatar-core--interactive">CD</div>
    </div>
  );
}
