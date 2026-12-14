import { useState } from "react";

function InputComponent() {
  const [user, setUser] = useState({ fullName: "", email: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prev) => ({
      ...prev, // Giữ nguyên các dữ liệu khác
      [name]: value, // Cập nhật dữ liệu theo name của input
    }));
  };

  return (
    <>
      <div>
        <h2>Cập nhật thông tin cá nhân</h2>
        <label>
          Họ và tên:
          <input
            type="text"
            name="fullName"
            value={user.fullName}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </label>
        <br />
        <h3>Thông tin đã nhập:</h3>
        <p>Họ và Tên: {user.fullName}</p>
        <p>Email: {user.email}</p>
      </div>
    </>
  );
}

export default InputComponent;
