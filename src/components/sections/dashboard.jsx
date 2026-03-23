import { useContext } from "react";
import { AppContext } from "../../context/AppContext";


const DashboardForm = () => {
  return (
    <section style={{ padding: "20px", textAlign: "center" }}>
      <h2>Dashboard Form</h2>

      <input
        placeholder="Enter something..."
        style={{ padding: "8px", marginBottom: "10px" }}
      />

      <br />

      <button>Submit</button>
    </section>
  );
};


const DashboardContent = () => {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Dashboard</h2>

      <p>User: {state.user || "Guest"}</p>
      <p>Count: {state.count}</p>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        -
      </button>
    </div>
  );
};


const Dashboard = () => {
  return (
    <>
      <DashboardForm />
      <DashboardContent />
    </>
  );
};

export default Dashboard;