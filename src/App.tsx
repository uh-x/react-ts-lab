import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

function Home() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>React TypeScript Lab</h1>

      <p>Welcome to my demo application.</p>

      <Link
        to="/dashboard"
        style={{
          padding: "10px 20px",
          backgroundColor: "#2563eb",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px"
        }}
      >
        Open Weather Dashboard
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}