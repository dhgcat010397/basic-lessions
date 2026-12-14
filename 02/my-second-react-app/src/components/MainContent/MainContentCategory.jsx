import MainContentItem from "./MainContentItem";

function MainContentCategory({ title, data }) {
  return (
    <>
      <section id="core-concepts">
        <h2>{title}</h2>
        <ul>
          {data.map((item) => (
            <MainContentItem key={item.id} {...item} />
          ))}
        </ul>
      </section>
    </>
  );
}

export default MainContentCategory;
