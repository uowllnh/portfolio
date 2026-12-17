import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { scrollToId } from "./scroll";
import "./Contact.css";

const LINKS = [
  { label: "GitHub", href: "https://github.com/uowllnh" },
  { label: "Velog", href: "https://velog.io/@pooh00316" },
  {
    label: "Feedback",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSeHXTlbklEjcNaYYAidyQIG0iB41w5zTOcDsvJ3ScavYyDpcA/viewform?usp=dialog",
  },
];

function useSeoulTime() {
  const format = () =>
    new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export default function Contact() {
  const time = useSeoulTime();

  return (
    <footer className="contact section" id="contact">
      <p className="eyebrow mono" data-reveal>
        (04) — Contact
      </p>

      <h2 className="contact__title">
        <span className="mask-line">
          <span>Let&apos;s build</span>
        </span>
        <span className="mask-line">
          <span>
            something <em>real</em>
          </span>
        </span>
      </h2>

      <div className="contact__row">
        <a
          className="contact__circle"
          href="mailto:uowllnh@gmail.com"
          data-magnetic
          data-cursor="MAIL"
        >
          <span>Say hello</span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>

        <ul className="contact__links">
          {LINKS.map((l) => (
            <li key={l.label} data-reveal>
              <a href={l.href} target="_blank" rel="noreferrer" className="link-roll">
                <span data-text={l.label}>{l.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
          <li data-reveal>
            <a href="mailto:uowllnh@gmail.com" className="link-roll">
              <span data-text="uowllnh@gmail.com">uowllnh@gmail.com</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="contact__bottom">
        <p className="mono">© 2026 KIM YURI</p>
        <p className="mono">Seoul {time}</p>
        <button
          type="button"
          className="circle-btn"
          onClick={() => scrollToId("top")}
          aria-label="맨 위로 이동"
          data-magnetic
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
