import { useState } from "react";
import "./../App.css";

function ModeComponent() {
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
        <h3>Warning!</h3>
        <p>Are you sure you want to activate this mode?</p>

        <menu>
          <button onClick={() => toggleActive(true, false)}>Confirm</button>
          <button onClick={() => toggleActive(false, false)}>Cancel</button>
        </menu>
      </>
    );
  } else if (active) {
    htmlContent = <p>Mode is active!</p>;
  } else {
    htmlContent = <button onClick={() => handleToggleActive()}>Active</button>;
  }

  return (
    <>
      <section id="examples">{htmlContent}</section>
    </>
  );
}

export default ModeComponent;
