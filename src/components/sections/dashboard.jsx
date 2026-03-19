import Input from "../ui/input";
import Button from "../ui/button";

const Dashboard = () => {
  return (
    <section style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <Input placeholder="Enter something..." />
      <br /><br />
      <Button text="Submit" />
    </section>
  );
};

export default Dashboard;