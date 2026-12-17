import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Cursor.css";

/**
 * 커스텀 커서 + 마그네틱 버튼
 * - [data-cursor="VIEW"] 위에서는 링이 커지면서 라벨 표시
 * - [data-magnetic] 요소는 커서 쪽으로 살짝 끌려옴
 * - 터치 기기(pointer: coarse)에서는 비활성화
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dotEl = dot.current;
    const ringEl = ring.current;
    const labelEl = label.current;
    if (!dotEl || !ringEl || !labelEl) return;

    const html = document.documentElement;
    html.classList.add("has-cursor");
    gsap.set([dotEl, ringEl], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xDot = gsap.quickTo(dotEl, "x", { duration: 0.12, ease: "power3" });
    const yDot = gsap.quickTo(dotEl, "y", { duration: 0.12, ease: "power3" });
    const xRing = gsap.quickTo(ringEl, "x", { duration: 0.55, ease: "power3" });
    const yRing = gsap.quickTo(ringEl, "y", { duration: 0.55, ease: "power3" });

    let magnet: HTMLElement | null = null;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dotEl, ringEl], { opacity: 1, duration: 0.3 });
      }
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target instanceof Element ? e.target : null;
      const labelTarget = target?.closest<HTMLElement>("[data-cursor]");
      const text = labelTarget?.dataset.cursor ?? "";
      if (labelEl.textContent !== text) labelEl.textContent = text;
      ringEl.classList.toggle("has-label", text.length > 0);
      ringEl.classList.toggle(
        "is-hover",
        !text && !!target?.closest("a, button"),
      );

      const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (nextMagnet !== magnet) {
        if (magnet) {
          gsap.to(magnet, {
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "elastic.out(1, 0.35)",
          });
        }
        magnet = nextMagnet;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(magnet, {
          x: dx * 0.35,
          y: dy * 0.35,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dotEl, ringEl], { opacity: 0, duration: 0.3 });
    };
    const onDown = () => ringEl.classList.add("is-down");
    const onUp = () => ringEl.classList.remove("is-down");

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
