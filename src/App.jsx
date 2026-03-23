import { useContext } from "react";
import { AppContext } from "./context/AppContext";

import Header from "./components/layout/header";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";
import Hero from "./components/sections/hero";
import Features from "./components/sections/features";
import Dashboard from "./components/sections/dashboard";
import Container from "./components/common/container";

const App = () => {
  const { state } = useContext(AppContext);

  return (
    <div className={state.theme === "dark" ? "dark" : "light"}>
      <Header />
      <Navbar />

      <Container>
        <Hero />
        <Features />
        <Dashboard />
      </Container>

      <Footer />
    </div>
  );
};

export default App;