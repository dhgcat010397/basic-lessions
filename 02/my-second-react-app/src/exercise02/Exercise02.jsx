import { useState } from "react";
import "./exercise02.css";

function Exercise02() {
  const [active, setActive] = useState(false);

  function toggleActive(active, alert) {
    setActive(active);
    setAlert(alert);
  }

  const [alert, setAlert] = useState(false);

  function handleToggleActive() {
    setAlert(true);
  }

  let htmlContent;
  if (alert) {
    htmlContent = (
      <>
        <div className="alert-box">
          <h3>Warning!</h3>
          <p>Are you sure you want to activate this mode?</p>
          <button
            className="confirm-btn"
            onClick={() => toggleActive(true, false)}
          >
            Confirm
          </button>
          <button
            className="cancel-btn"
            onClick={() => toggleActive(false, false)}
          >
            Cancel
          </button>
        </div>
      </>
    );
  } else if (active) {
    htmlContent = <p>Mode is active!</p>;
  } else {
    htmlContent = (
      <button className="action-btn" onClick={() => handleToggleActive()}>
        Activate Mode
      </button>
    );
  }

  return (
    <>
      <section id="examples" className="exercise02">
        {htmlContent}
      </section>
    </>
  );
}

export default Exercise02;
