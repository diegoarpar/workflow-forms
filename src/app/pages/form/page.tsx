"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/MoreVert";

export default function FormPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState({ name: "", lastName: "", dob: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", form);
  };

  const handleCancel = () => {
    setForm({ name: "", lastName: "", dob: "" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060b14", fontFamily: "'DM Sans', sans-serif", color: "#c8d6e8" }}>
      <AppBar position="static" sx={{ bgcolor: "#0a111e", borderBottom: "1px solid #1e2d45", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" sx={{ zIndex: 10 }} onClick={() => setSidebarOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
            Formulario
          </Typography>
          <Button color="inherit" variant="outlined" size="small" onClick={() => router.push("/pages/portal")}>
            Portal
          </Button>
        </Toolbar>
      </AppBar>

      {sidebarOpen && <NavMenu sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}

      <div style={{ padding: "40px 48px" }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#e8edf5" }}>
            Información Personal
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d5060" }}>
            Complete los datos del formulario
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#0a111e",
            border: "1px solid #1e2d45",
            borderRadius: 20,
            padding: 32,
            maxWidth: 480,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
              Nombre
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ingrese su nombre "
              required
              style={{
                background: "#060b14",
                border: "1px solid #1e2d45",
                borderRadius: 10,
                padding: "10px 14px",
                color: "#c8d6e8",
                fontSize: 14,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
              onBlur={(e) => (e.target.style.borderColor = "#1e2d45")}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
              Apellido
            </label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Ingrese su apellido"
              required
              style={{
                background: "#060b14",
                border: "1px solid #1e2d45",
                borderRadius: 10,
                padding: "10px 14px",
                color: "#c8d6e8",
                fontSize: 14,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
              onBlur={(e) => (e.target.style.borderColor = "#1e2d45")}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
              style={{
                background: "#060b14",
                border: "1px solid #1e2d45",
                borderRadius: 10,
                padding: "10px 14px",
                color: "#c8d6e8",
                fontSize: 14,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
                colorScheme: "dark",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
              onBlur={(e) => (e.target.style.borderColor = "#1e2d45")}
            />
          </div>

          <div style={{ display: "flex", gap: 10, paddingTop: 8 }}>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: "10px 0",
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                border: "none",
                borderRadius: 10,
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Enviar
            </button>
            <button
              type="button"
              onClick={handleCancel}
              style={{
                flex: 1,
                padding: "10px 0",
                background: "none",
                border: "1px solid #1e2d45",
                borderRadius: 10,
                color: "#5a6a85",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
