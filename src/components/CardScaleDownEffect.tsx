import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useEffect, useMemo, useRef } from "react";

export default function CardScaleDownEffect() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cards = useMemo(
    () => [...Array(10)].map(() => `hsl(${Math.random() * 360}, 70%, 60%)`),
    []
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;
      const q = gsap.utils.selector(sectionRef.current);
      const cards = q(".card-container");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${cards.length * 100}%`,
          scrub: true,
          pin: true,
          // markers: true,
        },
        defaults: {
          duration: 0.5,
        },
      });

      const scaleDown = 0.8;
      const rotation = 3;
      const opacity = 0;

      cards.forEach((card, i, arr) => {
        if (i === 0) {
          tl.to(card, {
            scale: scaleDown,
            rotate: rotation,
            opacity,
          });
          return;
        }
        if (i === arr.length - 1) {
          tl.to(
            card,
            {
              translateY: 0,
            },
            "-=0.49"
          );
          return;
        }

        tl.to(
          card,
          {
            translateY: 0,
          },
          "-=0.49"
        );
        tl.to(card, {
          scale: scaleDown,
          rotate: rotation,
          opacity,
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen relative overflow-hidden">
      {cards.map((color, i) => (
        <div
          key={i}
          className="h-[80vh] w-full flex items-center justify-center text-white text-3xl font-bold card-container absolute bottom-0 left-0 first:translate-y-0 translate-y-full"
          style={{ backgroundColor: color }}
        >
          <p>Card {i + 1}</p>
        </div>
      ))}
    </section>
  );
}
