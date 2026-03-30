"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import processInstanceServices from "@/app/api/processInstanceServices";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/MoreVert";

type ProcessEntry = { name: string; value: string };

export default function ActivityOne() {
  const router = useRouter();

  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  const taskId = urlParams.get("taskId");

  const [rows, setRows] = useState<ProcessEntry[]>([
    { name: "USER_NAME", value: "" },
    { name: "yearsOfExperience", value: "" },
  ]);

  const handleRowChange = (index: number, field: keyof ProcessEntry, value: string) => {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  };

  const handleAddRow = () => {
    setRows((prev) => [...prev, { name: "", value: "" }]);
  };

  const handleRemoveRow = (index: number) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const processInformation = rows.reduce<Record<string, string | number>>((acc, row) => {
      const parsed = Number(row.value);
      acc[row.name] = row.value !== "" && !isNaN(parsed) ? parsed : row.value;
      return acc;
    }, {});
    await processInstanceServices.CompleteTask(taskId, {
      workflowName: "onboarding",
      processInformation,
    });
  };

  const handleCancel = () => {
    setRows([
      { name: "USER_NAME", value: "" },
      { name: "yearsOfExperience", value: "" },
    ]);
  };

  const inputStyle: React.CSSProperties = {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#c8d6e8",
    fontSize: 14,
    fontFamily: "inherit",
    width: "100%",
    padding: "6px 8px",
  };

  const cellStyle: React.CSSProperties = {
    borderBottom: "1px solid #1e2d45",
    padding: 0,
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060b14", fontFamily: "'DM Sans', sans-serif", color: "#c8d6e8" }}>
      <AppBar position="static" sx={{ bgcolor: "#0a111e", borderBottom: "1px solid #1e2d45", boxShadow: "none" }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" sx={{ zIndex: 10 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
            Activity One
          </Typography>
          <Button color="inherit" variant="outlined" size="small" onClick={() => router.push("/")}>
            Inicio
          </Button>
        </Toolbar>
      </AppBar>

      <div style={{ padding: "40px 48px" }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#e8edf5" }}>
            Información Personal
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d5060" }}>
            Complete los datos de la actividad
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#0a111e",
            border: "1px solid #1e2d45",
            borderRadius: 20,
            padding: 32,
            maxWidth: 560,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
              Process Information
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr>
                  <th style={{ ...cellStyle, textAlign: "left", padding: "6px 8px", fontSize: 11, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em", width: "45%" }}>
                    Nombre
                  </th>
                  <th style={{ ...cellStyle, textAlign: "left", padding: "6px 8px", fontSize: 11, fontWeight: 700, color: "#5a6a85", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    Valor
                  </th>
                  <th style={{ ...cellStyle, width: 32 }} />
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td style={cellStyle}>
                      <input
                        type="text"
                        value={row.name}
                        onChange={(e) => handleRowChange(i, "name", e.target.value)}
                        placeholder="nombre"
                        required
                        style={inputStyle}
                      />
                    </td>
                    <td style={cellStyle}>
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) => handleRowChange(i, "value", e.target.value)}
                        placeholder="valor"
                        required
                        style={inputStyle}
                      />
                    </td>
                    <td style={{ ...cellStyle, textAlign: "center" }}>
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(i)}
                        style={{ background: "none", border: "none", color: "#3d5060", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: "4px 6px" }}
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              type="button"
              onClick={handleAddRow}
              style={{ marginTop: 12, background: "none", border: "1px dashed #1e2d45", borderRadius: 8, color: "#5a6a85", fontSize: 12, fontWeight: 600, cursor: "pointer", padding: "6px 14px", fontFamily: "inherit" }}
            >
              + Agregar fila
            </button>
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
    </div>
  );
}
