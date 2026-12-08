import { NavLink, Outlet } from "react-router-dom";

const primaryLinks = [
  { to: "/", label: "Tổng quan", end: true },
  { to: "/lessons", label: "Lộ trình bài học" },
  { to: "/hooks-lab", label: "Hooks lab" },
  { to: "/redux-lab", label: "Redux lab" },
];

const practiceLinks = [
  { to: "/architecture", label: "Kiến trúc ứng dụng" },
  { to: "/quality", label: "Testing & quality" },
];

export function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="React Learning Lab, về tổng quan">
          <span className="brand-mark">R</span>
          <span>React<span className="brand-light">Lab</span></span>
        </NavLink>
        <p className="nav-caption">HỌC TẬP</p>
        <nav aria-label="Điều hướng chính">
          {primaryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={"end" in link ? link.end : undefined}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <p className="nav-caption practice-caption">ĐI LÀM</p>
        <nav aria-label="Thực hành nâng cao">
          {practiceLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="status-dot" />
          <span>React 19 · TypeScript · RTK</span>
        </div>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <span>LEARNING PATH</span>
          <span className="topbar-meta">Từ nền tảng đến thực chiến</span>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
