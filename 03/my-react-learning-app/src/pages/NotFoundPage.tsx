import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">404 · NOT FOUND</p>
      <h1>Trang này chưa có trong lộ trình.</h1>
      <Link className="button button-primary" to="/">Về trang tổng quan</Link>
    </main>
  );
}
