export default function Card({ title, value }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "12px",
        color: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        transition: "0.3s",
        textAlign: "center"
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      <h4 style={{ opacity: 0.7 }}>{title}</h4>
      <p style={{ fontSize: "24px", marginTop: "10px" }}>{value}</p>
    </div>
  );
}