import { Link, useParams } from "react-router-dom";
import { lessons } from "../data/lessons";

export function LessonPage() {
  const { slug } = useParams();
  const lesson = lessons.find((item) => item.slug === slug);

  if (!lesson) {
    return (
      <section className="card not-found-card">
        <p className="eyebrow">KHÔNG TÌM THẤY BÀI HỌC</p>
        <h1>Đường dẫn này chưa có nội dung.</h1>
        <Link className="button button-primary" to="/lessons">Quay lại lộ trình</Link>
      </section>
    );
  }

  const lessonIndex = lessons.findIndex((item) => item.slug === lesson.slug);
  const nextLesson = lessons[lessonIndex + 1];

  return (
    <article className="lesson-detail">
      <Link to="/lessons" className="back-link">← Tất cả bài học</Link>
      <div className="page-heading lesson-heading">
        <p className="eyebrow">{lesson.category} <span>·</span> {lesson.level}</p>
        <h1>{lesson.title}</h1>
        <p className="hero-description">{lesson.summary}</p>
      </div>
      <div className="lesson-columns">
        <div>
          <section className="card lesson-section">
            <p className="eyebrow">MỤC TIÊU</p>
            <h2>Sau bài này, bạn sẽ biết</h2>
            <ul className="check-list">
              {lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}
            </ul>
          </section>
          <section className="card lesson-section">
            <p className="eyebrow">TƯ DUY CỐT LÕI</p>
            <h2>Hiểu trước khi viết</h2>
            <p className="body-copy">{lesson.explanation}</p>
            <div className="takeaway"><strong>Ghi nhớ</strong><p>{lesson.takeaway}</p></div>
          </section>
        </div>
        <section className="code-card">
          <div className="code-header"><span><i /> <i /> <i /></span><span>example.tsx</span><span>TSX</span></div>
          <pre><code>{lesson.code}</code></pre>
          <p className="code-caption">Ví dụ tối giản — hãy thử giải thích từng dòng trước khi chuyển bài.</p>
        </section>
      </div>
      <div className="lesson-footer">
        <span>BÀI {String(lessonIndex + 1).padStart(2, "0")} / {String(lessons.length).padStart(2, "0")}</span>
        {nextLesson && <Link className="button button-primary" to={`/lessons/${nextLesson.slug}`}>Bài tiếp theo <span aria-hidden="true">→</span></Link>}
      </div>
    </article>
  );
}
