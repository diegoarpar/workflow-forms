"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", lastName: "", dob: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitted:", form);
  };

  const handleCancel = () => {
    setForm({ name: "", lastName: "", dob: "" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060b14", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#0a111e",
          border: "1px solid #1e2d45",
          borderRadius: 20,
          padding: 32,
          width: "100%",
          maxWidth: 440,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#e8edf5", fontFamily: "'Sora', sans-serif" }}>
          Información Personal
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
            Nombre
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ingrese su nombre"
            required
            style={{ background: "#060b14", border: "1px solid #1e2d45", borderRadius: 10, padding: "10px 14px", color: "#c8d6e8", fontSize: 14, outline: "none", fontFamily: "inherit" }}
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
            style={{ background: "#060b14", border: "1px solid #1e2d45", borderRadius: 10, padding: "10px 14px", color: "#c8d6e8", fontSize: 14, outline: "none", fontFamily: "inherit" }}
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
            style={{ background: "#060b14", border: "1px solid #1e2d45", borderRadius: 10, padding: "10px 14px", color: "#c8d6e8", fontSize: 14, outline: "none", fontFamily: "inherit", colorScheme: "dark" }}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#1e2d45")}
          />
        </div>

        <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
          <button
            type="submit"
            style={{ flex: 1, padding: "10px 0", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            Enviar
          </button>
          <button
            type="button"
            onClick={handleCancel}
            style={{ flex: 1, padding: "10px 0", background: "none", border: "1px solid #1e2d45", borderRadius: 10, color: "#5a6a85", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
