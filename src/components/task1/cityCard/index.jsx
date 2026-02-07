import styles from "./styles.module.css";
function CityCard({ city }) {
  if (!city) return null;

  return (
    <div className={styles.cityCard}>
      <img src={city.imageUrl} alt={city.name} className={styles.img} />

      <h2>{city.name}</h2>
      <p>{city.description}</p>

      <h4>Intresting facts</h4>
      <ul>
        {city.facts.map((fact, index) => (
          <li key={index}>{fact}</li>
        ))}
      </ul>
    </div>
  );
}

export default CityCard;
