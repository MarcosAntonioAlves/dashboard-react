import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", vendas: 400 },
  { name: "Fev", vendas: 300 },
  { name: "Mar", vendas: 500 },
  { name: "Abr", vendas: 700 },
  { name: "Mai", vendas: 600 },
];

export default function ChartComponent() {
  return (
    <div style={{
      marginTop: "40px",
      background: "#1e293b",
      padding: "20px",
      borderRadius: "12px"
    }}>
      <h3 style={{ color: "#fff", marginBottom: "20px" }}>Vendas Mensais</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Line type="monotone" dataKey="vendas" stroke="#38bdf8" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}