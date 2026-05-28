export default function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#020617",
      color: "#fff",
      padding: "20px"
    }}>
      <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: "10px", cursor: "pointer" }}>Home</li>
        <li style={{ marginBottom: "10px", cursor: "pointer" }}>Relatórios</li>
        <li style={{ marginBottom: "10px", cursor: "pointer" }}>Configurações</li>
      </ul>
    </div>
  );
}