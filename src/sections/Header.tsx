import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToId } from "./scroll";
import "./Header.css";

const NAV = [
  { id: "works", label: "Works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const el = header.current;
        if (el) {
          el.classList.toggle(
            "is-hidden",
            self.direction === 1 && self.scroll() > 160,
          );
        }
        if (progress.current) {
          progress.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });
    return () => st.kill();
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progress} />
      </div>
      <header className="header" ref={header}>
        <button
          type="button"
          className="header__logo"
          onClick={() => scrollToId("top")}
          aria-label="맨 위로"
          data-magnetic
        >
          yuri<span>.</span>
        </button>
        <nav aria-label="주요 메뉴">
          <ul className="header__nav">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className="header__link"
                >
                  <span className="header__link-text" data-text={item.label}>
                    {item.label}
                  </span>
                  <sup>0{i + 1}</sup>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
