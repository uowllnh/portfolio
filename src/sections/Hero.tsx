import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import { scrollToId } from "./scroll";
import "./Hero.css";

// 3D Y 모노그램 — 같은 글자를 겹겹이 쌓아(translateZ) 두께를 만듭니다.
const LAYERS = 28;

function layerColor(i: number) {
  if (i <= 2) return "#9fd11f"; // 앞면 바로 뒤 라임 엣지
  const t = (i - 3) / (LAYERS - 4);
  const v = Math.round(58 - t * 36); // #3a → #16
  return `rgb(${v}, ${v}, ${v - 2})`;
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  // 인트로 + 스크롤 모션
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".hero__line > span");

      if (!ready) {
        gsap.set(lines, { yPercent: 115 });
        gsap.set(".y3d", { opacity: 0 });
        gsap.set(".y3d__intro", { rotationY: -140, rotationX: 30, scale: 0.55 });
        gsap.set(".hero__eyebrow, .hero__meta > *", { y: 24, opacity: 0 });
        return;
      }
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.4, stagger: 0.08 })
        .fromTo(".y3d", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.1)
        .fromTo(
          ".y3d__intro",
          { rotationY: -140, rotationX: 30, scale: 0.55 },
          { rotationY: 0, rotationX: 0, scale: 1, duration: 2.2, ease: "elastic.out(1, 0.6)" },
          0.1,
        )
        .fromTo(
          ".hero__eyebrow, .hero__meta > *",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.08 },
          0.5,
        );

      // 스크롤: Y가 돌면서 멀어지고, 카피는 위로 빠짐
      const scrub = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".y3d__scroll", { rotationY: 200, rotationX: 25, ease: "none", scrollTrigger: scrub });
      gsap.to(".y3d", { yPercent: 20, scale: 0.8, opacity: 0.25, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero__copy", { yPercent: -35, opacity: 0.15, ease: "none", scrollTrigger: scrub });
    }, el);

    return () => ctx.revert();
  }, [ready]);

  // 마우스로 3D 회전
  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const target = el.querySelector<HTMLElement>(".y3d__mouse");
    if (!target) return;
    const rY = gsap.quickTo(target, "rotationY", { duration: 1.2, ease: "power3" });
    const rX = gsap.quickTo(target, "rotationX", { duration: 1.2, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rY(nx * 50);
      rX(-ny * 36);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="hero" id="top" ref={root} aria-label="소개">
      <div className="hero__copy">
        <p className="hero__eyebrow mono">Kim Yuri — Front-end Developer</p>
        <h1 className="hero__title">
          <span className="hero__line">
            <span>Interfaces</span>
          </span>
          <span className="hero__line">
            <span>
              people <em>love</em>
            </span>
          </span>
          <span className="hero__line">
            <span>to use.</span>
          </span>
        </h1>
      </div>

      <div className="y3d" aria-hidden="true">
        <div className="y3d__scroll">
          <div className="y3d__intro">
            <div className="y3d__mouse">
              <div className="y3d__idle">
                <div className="y3d__letter">
                  {Array.from({ length: LAYERS }, (_, i) => (
                    <span
                      key={i}
                      className={`y3d__layer ${i === 0 ? "is-front" : ""}`}
                      style={
                        {
                          "--i": i,
                          color: i === 0 ? undefined : layerColor(i),
                        } as CSSProperties
                      }
                    >
                      Y
                    </span>
                  ))}
                  <span
                    className="y3d__glow"
                    style={{ "--i": LAYERS + 8 } as CSSProperties}
                  >
                    Y
                  </span>
                </div>

                <div className="y3d__orbit">
                  <div className="y3d__ring" />
                  <div className="y3d__spin">
                    <span className="y3d__sphere" />
                    <span className="y3d__sphere is-small" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__meta">
        <p className="mono">
          Based in Suwon, KR
          <br />
          React · TypeScript
        </p>
        <button
          type="button"
          className="pill-btn"
          onClick={() => scrollToId("manifesto")}
          data-magnetic
        >
          Scroll <ArrowDown size={16} aria-hidden="true" />
        </button>
        <p className="mono hero__status">
          <span className="pulse-dot" aria-hidden="true" />
          Open to work
        </p>
      </div>
    </section>
  );
}
