import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Manifesto.css";

// accent: true 인 단어는 스크롤 시 포인트 컬러로 채워짐
const LINES: { text: string; accent?: boolean }[][] = [
  [{ text: "화면을" }, { text: "그리는" }, { text: "것보다" }],
  [{ text: "사용자가" }, { text: "머무는" }, { text: "이유를" }],
  [{ text: "만드는" }, { text: "일에" }, { text: "집중합니다" }],
  [{ text: "문제를" }, { text: "발견하고" }],
  [{ text: "원인을" }, { text: "파고들어" }],
  [{ text: "구조로", accent: true }, { text: "해결합니다", accent: true }],
];

const FACES = ["front", "back", "left", "right", "top", "bottom"];

const STEPS = [
  {
    no: "01",
    title: "문제 발견",
    desc: "사용자가 멈칫하는 지점, 이탈하는 흐름을 먼저 찾습니다.",
  },
  {
    no: "02",
    title: "원인 분석",
    desc: "화면의 문제인지 구조의 문제인지 근본 원인을 파고듭니다.",
  },
  {
    no: "03",
    title: "TO-BE 설계",
    desc: "더 나은 흐름과 정보 구조를 디자인 관점에서 다시 그립니다.",
  },
  {
    no: "04",
    title: "구조 개선",
    desc: "재사용 가능한 컴포넌트와 상태 구조로 코드에 녹여냅니다.",
  },
];

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 단어가 스크롤에 맞춰 회색 → 흰색(포인트)으로 채워짐
      const words = gsap.utils.toArray<HTMLElement>(".manifesto__word", el);
      gsap.fromTo(
        words,
        { color: "#2a2a2a" },
        {
          color: (_i: number, w: HTMLElement) =>
            w.dataset.accent ? "#c8ff2e" : "#f2f2ee",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: el.querySelector(".manifesto__text"),
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );

      // 와이어프레임 큐브: 스크롤에 맞춰 회전 + 패럴랙스
      gsap.to(".cube-scroll", {
        rotationX: 140,
        rotationY: 220,
        yPercent: -60,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="manifesto section" id="manifesto" ref={root}>
      <p className="eyebrow mono" data-reveal>
        (01) — Manifesto
      </p>

      <div className="manifesto__body">
        <h2 className="manifesto__text">
          {LINES.map((line, i) => (
            <span className="manifesto__line" key={i}>
              {line.map((w) => (
                <span
                  className="manifesto__word"
                  data-accent={w.accent ? "true" : undefined}
                  key={w.text}
                >
                  {w.text}{" "}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="cube-wrap" aria-hidden="true">
          <div className="cube-scroll">
            <div className="cube">
              {FACES.map((f) => (
                <span key={f} className={`cube__face is-${f}`} />
              ))}
              <div className="cube cube--inner">
                {FACES.map((f) => (
                  <span key={f} className={`cube__face is-${f}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="process">
        <h3 className="process__title">
          <span className="mask-line">
            <span>문제에서</span>
          </span>
          <span className="mask-line">
            <span>
              구조<em>까지</em>
            </span>
          </span>
        </h3>
        <ol className="process__list">
          {STEPS.map((step) => (
            <li key={step.no} className="process__item" data-reveal>
              <span className="mono process__no">{step.no}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
