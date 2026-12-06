import { useEffect, useRef, useState } from 'react';

// Scroll-reveal wrapper: fades/slides an element in once ≥12% of it is visible.
// `as` picks the tag, `delay` (1-4) adds the .reveal-delay-N class.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cls = [className, 'reveal', delay ? `reveal-delay-${delay}` : '', visible ? 'visible' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={cls} {...rest}>
      {children}
    </Tag>
  );
}
