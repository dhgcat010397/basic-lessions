import { Link } from "react-router-dom";

const layers = [
  ["app/", "Composition root", "Router, Redux store, providers và typed hooks."],
  ["features/", "Business capabilities", "Cart/catalog slices, API endpoints và feature UI."],
  ["pages/", "Route screens", "Ghép feature thành màn hình theo URL."],
  ["components/", "Shared presentation", "Layout và UI dùng chung, không phụ thuộc business."],
  ["hooks/ · data/", "Reusable logic & content", "Custom hooks và dữ liệu curriculum độc lập."],
];

export function ArchitecturePage() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">ENGINEERING · APPLICATION ARCHITECTURE</p>
        <h1>Ranh giới rõ,<br /><span>thay đổi an toàn.</span></h1>
        <p className="hero-description">Tách theo trách nhiệm và feature; tránh tạo abstraction trước khi có bài toán thật.</p>
      </div>
      <section className="architecture-stack">
        {layers.map(([path, title, description], index) => (
          <div className="architecture-layer" key={path}>
            <span className="layer-index">{String(index + 1).padStart(2, "0")}</span>
            <code>{path}</code><strong>{title}</strong><p>{description}</p>
          </div>
        ))}
      </section>
      <div className="two-column-cards">
        <section className="card lesson-section">
          <p className="eyebrow">STATE OWNERSHIP</p><h2>Client state ≠ Server state</h2>
          <p className="body-copy">Local form/modal state thuộc component. Cross-feature client state như cart thuộc Redux. Dữ liệu API có lifecycle/cache thuộc RTK Query.</p>
        </section>
        <section className="card lesson-section">
          <p className="eyebrow">DEPENDENCY DIRECTION</p><h2>Đặt logic đúng chỗ</h2>
          <p className="body-copy">App ghép các feature; feature có thể dùng shared UI. Shared không import ngược business feature để tránh vòng phụ thuộc.</p>
        </section>
      </div>
      <div className="inline-callout">
        <div><strong>Tiếp theo: kiểm thử chất lượng</strong><span>Reducer test, component behavior và các bước CI cơ bản.</span></div>
        <Link className="text-link" to="/quality">Mở quality guide →</Link>
      </div>
    </>
  );
}
