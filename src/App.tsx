import { useCallback, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// CSS 순서 유지: detail → base → modal 오버라이드 → (각 섹션 CSS는 컴포넌트에서 import)
import "./styles/detail.css";
import "./styles/base.css";
import "./styles/project-modal.css";
import Preloader from "./sections/Preloader";
import Cursor from "./sections/Cursor";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Manifesto from "./sections/Manifesto";
import Marquee from "./sections/Marquee";
import Works from "./sections/Works";
import About from "./sections/About";
import Contact from "./sections/Contact";
import useScrollReveals from "./hooks/useScrollReveals";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  // 모션 줄이기 설정이면 프리로더를 건너뜁니다.
  const [ready, setReady] = useState(prefersReducedMotion);
  const handleLoaded = useCallback(() => setReady(true), []);

  useScrollReveals();

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <div className="site">
      {!ready && <Preloader onDone={handleLoaded} />}
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Header />
      <main>
        <Hero ready={ready} />
        <Manifesto />
        <Marquee />
        <Works />
        <About />
      </main>
      <Contact />
    </div>
  );
}
