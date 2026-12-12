function TabButton04({ label, isActive, onClick }) {
  function handleClick() {
    if (onClick) {
      onClick(label);
    } else {
      alert(`Tab button "${label}" clicked`);
      console.log(`Tab button "${label}" clicked`);
    }
  }

  return (
    <li>
      <button
        className={`tab-button ${isActive ? "active" : ""}`}
        onClick={handleClick}
      >
        {label}
      </button>
    </li>
  );
}

export default TabButton04;
