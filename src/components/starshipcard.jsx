const StarshipCard = ({ starships }) => {
  return (
    <ul>
      {starships.map((ship, index) => (
        <li key={index}>
          <h3>{ship.name}</h3>
          <p>Model: {ship.model}</p>
          <p>Class: {ship.starship_class || ship.class}</p>
          <p>Manufacturer: {ship.manufacturer}</p>
        </li>
      ))}
    </ul>
  );
};

export default StarshipCard;