function TabButton({ label, onClick, isSelected }) {
  return (
    <>
      <li>
        <button className={isSelected ? "active" : ""} onClick={onClick}>
          {label}
        </button>
      </li>
    </>
  );
}

export default TabButton;
