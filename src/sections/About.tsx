import "./About.css";
const SKILLS: { title: string; items: string[] }[] = [
  {
    title: "Front-End",
    items: [
      "React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS",
      "React Native", "Vue", "HTML", "CSS", "Kotlin", "Java", "Python",
    ],
  },
  {
    title: "Tools / Deployment",
    items: ["Figma", "Photoshop", "GitHub", "Notion", "Jira", "Firebase Hosting"],
  },
  {
    title: "Back-End / BaaS",
    items: ["Firebase Authentication", "Cloud Firestore"],
  },
];

const EDUCATION = [
  { period: "2020 — 2025", name: "성결대학교 컴퓨터공학과" },
  { period: "2015 — 2018", name: "광명북고등학교" },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <p className="eyebrow mono" data-reveal>
        (03) — About
      </p>

      <div className="about__grid">
        <div className="about__profile">
          <h2 className="section-title">
            <span className="mask-line">
              <span>Kim Yuri</span>
            </span>
            <span className="mask-line">
              <span className="about__kr">김유리</span>
            </span>
          </h2>
          <p className="about__role mono" data-reveal>
            <span className="pulse-dot" aria-hidden="true" /> Front-end Developer
          </p>
          <dl className="about__contact" data-reveal>
            <div>
              <dt className="mono">Birth</dt>
              <dd>1999 / 03 / 16</dd>
            </div>
            <div>
              <dt className="mono">Phone</dt>
              <dd>
                <a href="tel:+821076520790">+82 10 7652 0790</a>
              </dd>
            </div>
            <div>
              <dt className="mono">Email</dt>
              <dd>
                <a href="mailto:uowllnh@gmail.com">uowllnh@gmail.com</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="about__content">
          <p className="about__lead" data-reveal>
            보기 좋은 화면을 넘어, <em>왜 불편한지</em>를 먼저 묻는 개발자입니다.
            UI/UX 설계부터 React·TypeScript 구현까지 직접 다루며, 문제의 원인을
            찾아 더 나은 구조로 바꾸는 과정을 가장 좋아합니다.
          </p>

          <div className="about__block">
            <h3 className="about__label mono" data-reveal>
              Education
            </h3>
            <ul className="edu">
              {EDUCATION.map((e) => (
                <li key={e.name} data-reveal>
                  <span className="mono">{e.period}</span>
                  <strong>{e.name}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="about__block">
            <h3 className="about__label mono" data-reveal>
              Skills
            </h3>
            <div className="skills">
              {SKILLS.map((group) => (
                <div className="skills__group" key={group.title} data-reveal>
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
