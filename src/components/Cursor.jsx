import { useEffect, useRef } from 'react';

const HOVER_SELECTOR = 'a,button,[data-tilt],.skill-pill,.highlight-card';

// Custom dot + lagging ring + soft spotlight. Only active on devices with a fine pointer (mouse).
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spot = spotRef.current;

    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf;

    const onMove = (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      spot.style.left = `${e.clientX}px`;
      spot.style.top = `${e.clientY}px`;
    };
    const animate = () => {
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      raf = requestAnimationFrame(animate);
    };
    const onDown = () => {
      dot.style.width = '12px';
      dot.style.height = '12px';
    };
    const onUp = () => {
      dot.style.width = '8px';
      dot.style.height = '8px';
    };
    // one delegated listener covers every link/button/card, including ones added later
    const onOver = (e) => {
      const hit = e.target instanceof Element && e.target.closest(HOVER_SELECTOR);
      dot.style.background = hit ? 'var(--accent-cyan)' : 'var(--accent-blue)';
      ring.style.width = hit ? '48px' : '36px';
      ring.style.height = hit ? '48px' : '36px';
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onOver);
    animate();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-spotlight" ref={spotRef} />
    </>
  );
}
