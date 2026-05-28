import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import ChartComponent from "../components/Chart";

export default function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      
      <Sidebar />

      <div style={{
        padding: "20px",
        width: "100%",
        background: "#0f172a",
        minHeight: "100vh",
        color: "#fff"
      }}>
        <h1 style={{ marginBottom: "30px" }}>Dashboard</h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          <Card title="Vendas" value="R$ 5.000" />
          <Card title="Usuários" value="120" />
          <Card title="Pedidos" value="35" />
        </div>

        <ChartComponent />
      </div>
    </div>
  );
}