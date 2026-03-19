const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <h2 style={styles.logo}>ProApp</h2>

        <div style={styles.links}>
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Dashboard</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

const styles = {
  nav: {
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb"
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    color: "#4f46e5",
    margin: 0
  },
  links: {
    display: "flex",
    gap: "25px"
  }
};