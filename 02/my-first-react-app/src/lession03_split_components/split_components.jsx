import data from "./../data/data";
import ItemCard from "./components/Body/ItemCard";
import Header from "./components/Header/Header";

function SplitComponents() {
  return (
    <>
      <Header />
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          padding: 0,
          margin: 0,
        }}
      >
        <ItemCard {...data[0]} />
        <ItemCard {...data[1]} />
        <ItemCard {...data[2]} />
      </ul>
    </>
  );
}

export default SplitComponents;
