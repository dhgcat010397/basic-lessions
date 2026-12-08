import { Link } from "react-router-dom";

const checks = [
  { command: "npm run lint", purpose: "Quy tắc code và React Hooks." },
  { command: "npm run typecheck", purpose: "TypeScript strict type checking." },
  { command: "npm test", purpose: "Test reducer và hành vi quan trọng." },
  { command: "npm run build", purpose: "Xác nhận bundle production." },
];

export function QualityPage() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">ENGINEERING · QUALITY GATES</p>
        <h1>Chất lượng là<br /><span>một phần của feature.</span></h1>
        <p className="hero-description">Giao diện accessible, test theo hành vi và kiểm tra tự động trước khi merge.</p>
      </div>
      <div className="two-column-cards">
        <section className="card lesson-section">
          <p className="eyebrow">TESTING STRATEGY</p><h2>Test điều người dùng thấy</h2>
          <ul className="check-list">
            <li>Unit test reducer cho business rules thuần.</li>
            <li>Component test tương tác qua role, label và accessible name.</li>
            <li>Tránh assert implementation detail hoặc state nội bộ.</li>
            <li>Thêm integration/E2E khi flow nhiều feature hoặc rủi ro cao.</li>
          </ul>
        </section>
        <section className="card lesson-section">
          <p className="eyebrow">ACCESSIBILITY</p><h2>Accessible by default</h2>
          <ul className="check-list">
            <li>Dùng semantic HTML và label gắn đúng input.</li>
            <li>Thông báo loading bằng status, lỗi bằng alert.</li>
            <li>Đảm bảo thao tác bàn phím và focus nhìn thấy được.</li>
            <li>Không dùng màu sắc làm tín hiệu duy nhất.</li>
          </ul>
        </section>
      </div>
      <section className="card quality-card">
        <div className="section-heading compact-heading"><div><p className="eyebrow">LOCAL QUALITY GATES</p><h2>Trước khi push</h2></div><span className="live-tag"><i /> CI READY</span></div>
        <div className="quality-list">
          {checks.map((check) => <div className="quality-row" key={check.command}><code>{check.command}</code><span>{check.purpose}</span><b>✓</b></div>)}
        </div>
      </section>
      <div className="inline-callout">
        <div><strong>Sẵn sàng đọc ví dụ source code?</strong><span>Curriculum có ví dụ TypeScript/TSX từ cơ bản đến dự án.</span></div>
        <Link className="text-link" to="/lessons">Quay lại bài học →</Link>
      </div>
    </>
  );
}
