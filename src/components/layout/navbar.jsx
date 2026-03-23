import { useContext } from "react";
import { AppContext } from "../../context/AppContext";


const NavbarLinks = () => {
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


const NavbarActions = () => {
  const { state, dispatch } = useContext(AppContext);

  return (
    <nav style={styles.actionsNav}>
      <h2>My App</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
          {state.theme}
        </button>

        {state.user ? (
          <button onClick={() => dispatch({ type: "LOGOUT" })}>
            Logout
          </button>
        ) : (
          <button onClick={() =>
            dispatch({ type: "LOGIN", payload: "Kavya" })
          }>
            Login
          </button>
        )}
      </div>

      <p>User: {state.user || "Guest"}</p>
    </nav>
  );
};

const Navbar = () => {
  return (
    <>
      <NavbarLinks />
      <NavbarActions />
    </>
  );
};

export default Navbar;


const styles = {
  nav: {
    background: "#ffffff",
    borderBottom: "1px solid #6d717a"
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
    color: "#433cd6",
    margin: 0
  },
  links: {
    display: "flex",
    gap: "25px"
  },
  actionsNav: {
    padding: "10px",
    textAlign: "center"
  }
};