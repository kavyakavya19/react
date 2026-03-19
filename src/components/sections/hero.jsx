import Button from "../ui/button";

const Hero = () => {
  return (
    <section style={{ padding: "40px", textAlign: "center" }}>
      <h2>Welcome to React App</h2>
      <p>Build modern UI easily</p>
      <Button text="Get Started" />
    </section>
  );
};


export default Hero;
const styles = {
  hero: {
    textAlign: "center",
    marginTop: "60px",
    marginBottom: "40px"
  }
};