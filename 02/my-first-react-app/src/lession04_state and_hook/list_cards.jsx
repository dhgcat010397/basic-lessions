import data from "../data/data";
import ItemCard04 from "./components/Body/ItemCard04";
import Header04 from "./components/Header/Header04";

function ListCards() {
  return (
    <>
      <Header04 />
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          padding: 0,
          margin: 0,
        }}
      >
        <ItemCard04 {...data[0]} />
        <ItemCard04 {...data[1]} />
        <ItemCard04 {...data[2]} />
      </ul>
    </>
  );
}

export default ListCards;
