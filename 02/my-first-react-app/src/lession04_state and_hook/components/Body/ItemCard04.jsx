import PropTypes from "prop-types";

ItemCard04.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  image: PropTypes.string.isRequired,
};

function ItemCard04({ id, title, description, image }) {
  return (
    <li>
      <div id={id}></div>
      <h1>{title}</h1>
      <p>{description}</p>
      <img src={image} alt={title} width="200" height="200" />
    </li>
  );
}

export default ItemCard04;
