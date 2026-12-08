import img from "./../assets/hero.png";

let today = new Date().toLocaleDateString();
let time = new Date().toLocaleTimeString();

const welComeMessages = [
  "Chào mừng bạn đến với React!",
  "Rất vui được chào đón bạn đến với thế giới React",
  "Chúng ta sẽ được học các kiến thức thú vị về React",
];

function randomMessage() {
  return welComeMessages[Math.floor(Math.random() * welComeMessages.length)];
}

let isLoggedIn = true;
let user = {
  name: "Nguyễn Văn A",
  email: "nguyenvana@example.com",
};

function RenderDynamicData() {
  const title = randomMessage();

  return (
    <>
      <h1>{title}</h1>
      <p>
        Hôm nay là: <strong>{today}</strong>
      </p>
      <p>
        Thời gian hiện tại là: <strong>{time}</strong>
      </p>

      <p>{isLoggedIn ? "Bạn đã đăng nhập" : "Bạn chưa đăng nhập"}</p>
      <p>{user.name}</p>
      <p>{user.email}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img src={img} alt="Random Unsplash" width="200" height="200" />
      </div>
    </>
  );
}

export default RenderDynamicData;
