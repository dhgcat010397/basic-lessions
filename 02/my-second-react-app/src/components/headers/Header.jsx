import logo from "../../assets/hero.png";
import "./header.css";

function Header() {
  return (
    <>
      <header>
        <img src={logo} alt="logo" />
        <h1>ReactJS</h1>
        <p>
          Học React - Khám phá cách xây dựng ứng dụng linh hoạt, hiện đại, và
          đầy sáng tạo!
        </p>
      </header>
    </>
  );
}

export default Header;
