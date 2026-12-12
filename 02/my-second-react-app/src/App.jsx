import "./App.css";
import Header from "./components/headers/Header";
import MainContent from "./components/MainContent";
import TabComponent from "./components/TabComponent";
import { EXAMPLES, myData } from "./data/data";
import Exercise02 from "./exercise02/Exercise02";

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Khái niệm chính trong React</h2>
          <ul>
            {myData.map((item) => (
              <MainContent key={item.id} {...item} />
            ))}
          </ul>
        </section>

        <div className="ticks"></div>
        <TabComponent data={EXAMPLES} />

        <div className="ticks"></div>
        <Exercise02 />

        <div className="ticks"></div>
        <section id="spacer"></section>
      </main>
    </>
  );
}

export default App;
