import { Link } from "react-router-dom";
import { lessons } from "../data/lessons";

const tracks = [
  {
    number: "01",
    title: "React fundamentals",
    description: "Component, JSX, props, state, events, lists và forms.",
    to: "/lessons/components-props",
    tone: "mint",
  },
  {
    number: "02",
    title: "Hooks, hiểu đến gốc",
    description: "useEffect đúng cách, custom hooks và tối ưu hiệu năng.",
    to: "/hooks-lab",
    tone: "violet",
  },
  {
    number: "03",
    title: "Redux Toolkit & RTK Query",
    description: "Luồng state, slice, selectors, server cache và async UI.",
    to: "/redux-lab",
    tone: "orange",
  },
  {
    number: "04",
    title: "Production mindset",
    description: "Feature architecture, routing, testing và quality gates.",
    to: "/architecture",
    tone: "blue",
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> REACT DEVELOPER PATH</p>
          <h1>Xây nền tảng.<br /><span>Ship sản phẩm.</span></h1>
          <p className="hero-description">
            Lộ trình thực hành React từ những component đầu tiên đến kiến trúc,
            Hooks và Redux Toolkit trong ứng dụng thực tế.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/lessons">Bắt đầu lộ trình <span aria-hidden="true">→</span></Link>
            <Link className="text-link" to="/redux-lab">Xem Redux lab</Link>
          </div>
          <div className="hero-stats">
            <div><strong>{lessons.length}</strong><span>bài học</span></div>
            <div><strong>5</strong><span>chặng học</span></div>
            <div><strong>3</strong><span>lab tương tác</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Minh họa kiến trúc React app">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core"><span>R</span><small>React</small></div>
          <div className="orbit-node node-top">Hooks</div>
          <div className="orbit-node node-right">Redux</div>
          <div className="orbit-node node-bottom">Ship</div>
          <div className="orbit-node node-left">UI</div>
          <div className="visual-caption">ONE-WAY DATA FLOW <span>✦</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">LỘ TRÌNH CÓ CHỦ ĐÍCH</p><h2>Học theo từng chặng</h2></div>
          <Link className="text-link" to="/lessons">Tất cả bài học <span aria-hidden="true">→</span></Link>
        </div>
        <div className="track-grid">
          {tracks.map((track) => (
            <Link to={track.to} className="track-card" key={track.number}>
              <div className={`track-icon ${track.tone}`}>{track.number}</div>
              <div><h3>{track.title}</h3><p>{track.description}</p></div>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bottom-callout">
        <div><p className="eyebrow">HỌC BẰNG CÁCH LÀM</p><h2>Đừng chỉ đọc về Redux.<br />Hãy dispatch một action.</h2></div>
        <Link className="button button-dark" to="/redux-lab">Mở Redux playground <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
