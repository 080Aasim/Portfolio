import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

const ScrambledText = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  className = '',
  style = {},
  children
}) => {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const split = SplitText.create(rootRef.current.querySelector('p'), {
      type: 'words,chars',
      wordsClass: 'scramble-word',
      charsClass: 'inline-block will-change-transform'
    });

    split.chars.forEach(el => {
      const c = el;
      const { width } = c.getBoundingClientRect();
      gsap.set(c, {
        attr: { 'data-content': c.innerHTML },
        ...(width > 0 ? { width } : {}),
      });
    });

    const handleMove = e => {
      split.chars.forEach(el => {
        const c = el;
        const { left, top, width, height } = c.getBoundingClientRect();
        const dx = e.clientX - (left + width / 2);
        const dy = e.clientY - (top + height / 2);
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          gsap.to(c, {
            overwrite: true,
            duration: duration * (1 - dist / radius),
            scrambleText: {
              text: c.dataset.content || '',
              chars: scrambleChars,
              speed
            },
            ease: 'none'
          });
        }
      });
    };

    const el = rootRef.current;
    const motion = window.matchMedia('(max-width: 768px) and (prefers-reduced-motion: no-preference)');
    const play = () => {
      if (!motion.matches) return;
      split.chars.forEach((c, i) => gsap.to(c, {
        overwrite: true, delay: 0.18 + i * 0.009, duration: 0.38,
        scrambleText: { text: c.dataset.content, chars: scrambleChars, speed }
      }));
    };
    play();
    motion.addEventListener('change', play);
    el.addEventListener('pointerdown', handleMove, { passive: true });
    el.addEventListener('pointermove', handleMove);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      motion.removeEventListener('change', play);
      el.removeEventListener('pointerdown', handleMove);
      gsap.killTweensOf(split.chars);
      split.revert();
    };
  }, [radius, duration, speed, scrambleChars]);

  return (
    <div
      ref={rootRef}
      className={`m-[7vw] max-w-[800px] font-mono text-[clamp(14px,4vw,32px)] text-white ${className}`}
      style={style}>
      {children}
    </div>
  );
};

export default ScrambledText;
