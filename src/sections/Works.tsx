import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ProjectTemplate from "../components/ProjectTemplate";
import ProjectDetail from "../components/ProjectDetail";
import { fetchProjects, localProjects, seedAllProjects } from "../api/seedProject";
import "./Works.css";

type Filter = "all" | "personal" | "team";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "personal", label: "Single" },
  { id: "team", label: "Team" },
];

export default function Works() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const { data: projects = localProjects } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    placeholderData: localProjects,
    retry: 1,
  });

  const seedProjectsMutation = useMutation({
    mutationFn: async () => {
      const result = await seedAllProjects();
      if (!result.ok) {
        throw result.error instanceof Error
          ? result.error
          : new Error("프로젝트 데이터 저장에 실패했습니다.");
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  const visible = useMemo(
    () => projects.filter((p) => filter === "all" || p.category === filter),
    [projects, filter],
  );
  const visibleKey = visible.map((p) => p.id).join("|");
  const selectedProject = projects.find((p) => p.id === selectedId);

  // 리스트 등장 모션 (필터 바뀔 때도 다시 재생)
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        list.querySelectorAll(".work-row"),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: list, start: "top 85%", once: true },
        },
      );
    });
    return () => mm.revert();
  }, [visibleKey]);

  // 커서를 따라다니는 이미지 미리보기
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || !window.matchMedia("(pointer: fine)").matches) return;
    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
    const rTo = gsap.quickTo(preview, "rotate", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
      lastX = e.clientX;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    gsap.to(preview, {
      scale: hoveredId ? 1 : 0.6,
      opacity: hoveredId ? 1 : 0,
      duration: 0.5,
      ease: "power3.out",
    });
  }, [hoveredId]);

  // 모달 열리면 배경 스크롤 잠금
  useEffect(() => {
    if (!selectedId) return;
    const html = document.documentElement;
    html.classList.add("is-modal-open");
    return () => html.classList.remove("is-modal-open");
  }, [selectedId]);

  const seedStatus = seedProjectsMutation.isPending
    ? "저장 중..."
    : seedProjectsMutation.isSuccess
      ? "Firebase 저장 완료"
      : seedProjectsMutation.isError
        ? `저장 실패: ${seedProjectsMutation.error.message}`
        : "";

  return (
    <section className="works section" id="works">
      <div className="works__head">
        <p className="eyebrow mono" data-reveal>
          (02) — Selected Works
        </p>
        <h2 className="section-title">
          <span className="mask-line">
            <span>
              Works<sup className="mono">({String(visible.length).padStart(2, "0")})</sup>
            </span>
          </span>
        </h2>

        <div className="works__filters" role="tablist" aria-label="프로젝트 분류">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`chip ${filter === f.id ? "is-active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {import.meta.env.DEV && (
          <div className="works__dev">
            <button
              type="button"
              className="chip"
              onClick={() => seedProjectsMutation.mutate()}
              disabled={seedProjectsMutation.isPending}
            >
              Firebase 데이터 업데이트 (DEV)
            </button>
            {seedStatus && <span className="mono">{seedStatus}</span>}
          </div>
        )}
      </div>

      <ol className="works__list" ref={listRef} onMouseLeave={() => setHoveredId(null)}>
        {visible.map((p, i) => (
          <li className="work-row" key={p.id}>
            <button
              type="button"
              className="work-row__btn"
              data-cursor="VIEW"
              onMouseEnter={() => setHoveredId(p.id)}
              onFocus={() => setHoveredId(p.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => {
                setHoveredId(null);
                setSelectedId(p.id);
              }}
              aria-label={`${p.title} 프로젝트 상세 보기`}
            >
              <span className="work-row__no mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="work-row__title">{p.title}</span>
              <span className="work-row__desc">{p.description}</span>
              <span className="work-row__meta mono">
                {p.category === "team" ? "Team" : "Single"}
                <br />
                {p.period}
              </span>
              <span className="work-row__arrow" aria-hidden="true">
                <ArrowUpRight size={28} strokeWidth={1.5} />
              </span>
              {p.image1 && (
                <img className="work-row__thumb" src={p.image1} alt="" loading="lazy" />
              )}
            </button>
          </li>
        ))}
      </ol>

      <div className="works-preview" ref={previewRef} aria-hidden="true">
        {visible.map((p) => (
          <div
            key={p.id}
            className={`works-preview__item ${hoveredId === p.id ? "is-active" : ""}`}
          >
            {p.image1 ? (
              <img src={p.image1} alt="" />
            ) : (
              <span className="works-preview__fallback">{p.title}</span>
            )}
          </div>
        ))}
      </div>

      {selectedProject && (
        <ProjectTemplate onClose={() => setSelectedId(null)}>
          <ProjectDetail {...selectedProject} />
        </ProjectTemplate>
      )}
    </section>
  );
}
