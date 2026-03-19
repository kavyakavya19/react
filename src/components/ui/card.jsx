const Card = ({ title, desc }) => {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
};

export default Card;

const styles = {
  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    width: "240px",
    textAlign: "center",
    border: "1px solid #e5e7eb"
  }
};