import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal wrapper: children fade/slide in the first time they
 * enter the viewport. Uses the browser's IntersectionObserver
 * (no animation library needed). Users who prefer reduced motion
 * see content immediately — handled in CSS.
 *
 * Props:
 *  - as:    HTML tag to render (default 'div')
 *  - delay: stagger delay in ms
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
