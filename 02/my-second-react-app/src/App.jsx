import "./App.css";
import Header from "./components/Headers/Header";
import InputComponent from "./components/Inputs/InputComponent";
import MainContentCategory from "./components/MainContent/MainContentCategory";
import TabComponent from "./components/TabComponent";
import { EXAMPLES, myData } from "./data/data";
import Exercise02 from "./exercise02/Exercise02";

function App() {
  return (
    <>
      <Header />
      <main>
        <MainContentCategory
          title="Khái niệm chính trong React"
          data={myData}
        />

        <div className="ticks"></div>
        <TabComponent data={EXAMPLES} />

        <div className="ticks"></div>
        <Exercise02 />

        <div className="ticks"></div>
        <InputComponent />

        <section id="spacer"></section>
      </main>
    </>
  );
}

export default App;
