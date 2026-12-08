import PropTypes from "prop-types";

PropsInReact.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  image: PropTypes.string.isRequired,
};

function PropsInReact({ title, description, image }) {
  return (
    <li>
      <h1>{title}</h1>
      <p>{description}</p>
      <img src={image} alt={title} width="200" height="200" />
    </li>
  );
}

export default PropsInReact;
