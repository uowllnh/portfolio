import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * 공통 스크롤 등장 모션
 * - [data-reveal]      : 아래에서 페이드업
 * - .mask-line > span  : 마스크 안에서 한 줄씩 밀려 올라오는 텍스트
 */
export default function useScrollReveals() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-reveal]", { y: 50, opacity: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            overwrite: true,
          }),
      });

      gsap.set(".mask-line > span", { yPercent: 110 });
      ScrollTrigger.batch(".mask-line", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(
            batch.map((line) => (line as HTMLElement).firstElementChild),
            {
              yPercent: 0,
              duration: 1.2,
              stagger: 0.12,
              ease: "expo.out",
            },
          ),
      });
    });

    return () => mm.revert();
  }, []);
}
