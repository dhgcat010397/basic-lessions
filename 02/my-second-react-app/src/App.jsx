import "./App.css";
import TabComponent from "./components/TabComponent";
import { EXAMPLES } from "./data/data";
import Exercise02 from "./exercise02/Exercise02";

function App() {
  return (
    <>
      <TabComponent data={EXAMPLES} />

      <div className="ticks"></div>
      <Exercise02 />

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
