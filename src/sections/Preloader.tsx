import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Preloader.css";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.add("is-loading");

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          html.classList.remove("is-loading");
          onDone();
        },
      });

      tl.from(".preloader__top > *", {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "expo.out",
      })
        .to(
          counter,
          {
            value: 100,
            duration: 1.7,
            ease: "power3.inOut",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(
                  Math.round(counter.value),
                ).padStart(3, "0");
              }
            },
          },
          0.1,
        )
        .to(
          ".preloader__bar > span",
          { scaleX: 1, duration: 1.7, ease: "power3.inOut" },
          0.1,
        )
        .to(".preloader__inner", {
          yPercent: -40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.in",
        })
        .to(
          root.current,
          { yPercent: -100, duration: 1, ease: "expo.inOut" },
          "-=0.25",
        );
    }, root);

    return () => {
      ctx.revert();
      html.classList.remove("is-loading");
    };
  }, [onDone]);

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__top">
          <span>KIM YURI</span>
          <span>Portfolio ©2026</span>
        </div>
        <div className="preloader__bottom">
          <div className="preloader__bar">
            <span />
          </div>
          <p className="preloader__count">
            <span ref={countRef}>000</span>
            <sup>%</sup>
          </p>
        </div>
      </div>
    </div>
  );
}
