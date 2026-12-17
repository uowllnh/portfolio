import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Marquee.css";

const ROW_A = ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite", "Firebase"];
const ROW_B = ["UI / UX", "Figma", "Flutter", "Dart", "Android", "Interaction"];

function Track({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // 끊김 없는 루프를 위해 2번 반복
  const doubled = [...items, ...items];
  return (
    <div className={`marquee__row ${reverse ? "is-reverse" : ""}`}>
      <div className="marquee__track">
        {doubled.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`} aria-hidden={i >= items.length}>
            {item}
            <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 스크롤 속도에 따라 텍스트가 기울어짐 (velocity skew)
      const tracks = el.querySelectorAll(".marquee__track");
      const skewTo = gsap.quickTo(tracks, "skewX", { duration: 0.5, ease: "power3" });
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          skewTo(gsap.utils.clamp(-14, 14, self.getVelocity() / -250));
        },
        onLeave: () => skewTo(0),
        onLeaveBack: () => skewTo(0),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="marquee" ref={root} aria-label="주요 기술">
      <Track items={ROW_A} />
      <Track items={ROW_B} reverse />
    </section>
  );
}
