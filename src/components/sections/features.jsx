import Card from "../ui/card";

const Features = () => {
  return (
    <section style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <Card title="Fast" desc="Lightning speed" />
      <Card title="Reusable" desc="Write once use anywhere" />
      <Card title="Modern" desc="Latest tech" />
    </section>
  );
};


export default Features;
const styles = {
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    marginTop: "30px"
  }
};