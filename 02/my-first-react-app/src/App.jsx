import { useState } from "react";
import "./App.css";
import TabButton04 from "./lession04_state and_hook/components/Buttons/TabButton04";
import ListCards from "./lession04_state and_hook/list_cards";

function App() {
  const [greeting, setGreeting] = useState("Chào bạn!");

  function updateGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return "Chào buổi sáng!";
    } else if (hour >= 12 && hour < 18) {
      return "Chào buổi chiều!";
    } else {
      return "Chào buổi tối!";
    }
  }

  function handleTabClick() {
    setGreeting(updateGreeting());
  }

  return (
    <>
      <main>
        <section id="split-components">
          <ListCards />
        </section>

        <section id="examples">
          <h2>Bài tập</h2>
          <p>
            Hiển thị một thông báo mặc định là "Chào bạn!". Khi người dùng nhấn
            vào nút "Cập nhật lời chào", thông báo sẽ được cập nhật dựa trên
            thời gian hiện tại:
            <ul
              style={{
                listStyle: "none",
                // display: "flex",
                gap: "20px",
                padding: 0,
                margin: 0,
              }}
            >
              <li>5h - 12h: "Chào buổi sáng!"</li>
              <li>12h - 18h: "Chào buổi chiều!"</li>
              <li>Sau 18h: "Chào buổi tối!"</li>
            </ul>
          </p>
          <menu>
            {greeting && <h3>{greeting}</h3>}
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                gap: "20px",
                padding: 0,
                margin: 0,
              }}
            >
              <TabButton04
                label="Cập nhật lời chào"
                onClick={() => {
                  handleTabClick();
                }}
              />
            </ul>
          </menu>
        </section>
      </main>
    </>
  );
}

export default App;
