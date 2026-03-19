const Button = ({ text }) => {
  return (
    <button style={styles.btn}>
      {text}
    </button>
  );
};

export default Button;

const styles = {
  btn: {
    marginTop: "20px",
    padding: "12px 24px",
    background: "#4F46E5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  }
};