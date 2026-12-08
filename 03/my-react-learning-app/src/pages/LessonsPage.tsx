import { Link } from "react-router-dom";
import { lessons } from "../data/lessons";

const categoryOrder = [
  "React fundamentals",
  "Hooks",
  "Redux",
  "Application architecture",
  "Engineering practices",
];

export function LessonsPage() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">CURRICULUM · 5 CHẶNG</p>
        <h1>Lộ trình bài học</h1>
        <p className="hero-description">Đi từ mô hình component đến những quyết định kiến trúc thường gặp trong codebase sản phẩm.</p>
      </div>
      <div className="curriculum">
        {categoryOrder.map((category, index) => {
          const categoryLessons = lessons.filter((lesson) => lesson.category === category);
          return (
            <section className="curriculum-section" key={category}>
              <div className="curriculum-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="curriculum-content">
                <p className="eyebrow">{category}</p>
                {categoryLessons.map((lesson, lessonIndex) => (
                  <Link className="lesson-row" to={`/lessons/${lesson.slug}`} key={lesson.slug}>
                    <span className="lesson-index">{String(lessonIndex + 1).padStart(2, "0")}</span>
                    <span className="lesson-title">{lesson.title}<small>{lesson.summary}</small></span>
                    <span className="level-tag">{lesson.level}</span>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
