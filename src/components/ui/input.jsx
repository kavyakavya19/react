const Input = ({ placeholder }) => {
  return <input style={styles.input} placeholder={placeholder} />;
};

export default Input;

const styles = {
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px"
  }
};