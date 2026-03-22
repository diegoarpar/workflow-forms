"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/MoreVert";
import NavMenu from "@/app/feature/menus/menu";
import FormServices from "@/app/api/formServices";

type FormDef = {
  id: string;
  name: string;
  description?: string;
  href?: string;
  active: boolean;
  workflowId?: string;
  createdAt?: string;
};

const SEED_FORMS: FormDef[] = [
  { id: "1", name: "Solicitud de permisos", description: "Formulario para solicitar permisos laborales", href: "", active: true },
  { id: "2", name: "Radicación de documentos", description: "Ingreso de documentos al sistema", href: "", active: true },
  { id: "3", name: "Evaluación de desempeño", description: "Formulario de evaluación anual", href: "", active: false },
];

const CARD_COLORS = [
  { from: "#3b82f6", to: "#1d4ed8" },
  { from: "#8b5cf6", to: "#6d28d9" },
  { from: "#10b981", to: "#047857" },
  { from: "#f59e0b", to: "#b45309" },
  { from: "#ef4444", to: "#b91c1c" },
  { from: "#06b6d4", to: "#0e7490" },
];

type ModalMode = "create" | "edit" | null;

export default function FormPortal() {
  const [forms, setForms] = useState<FormDef[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<FormDef | null>(null);
  const [iframeLoading, setIframeLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [formData, setFormData] = useState({ name: "", description: "", href: "", active: true });
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const router = useRouter();

  const fetchForms = () => {
    setLoading(true);
    FormServices.GetForms()
      .then((res) => res.json())
      .then((data) => {
        setForms(Array.isArray(data) ? data : Array.isArray(data.forms) ? data.forms : SEED_FORMS);
      })
      .catch(() => setForms(SEED_FORMS))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchForms(); }, []);

  const filtered = forms.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      (f.description ?? "").toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = forms.filter((f) => f.active).length;

  const openForm = (form: FormDef) => {
    if (!form.active) return;
    setIframeLoading(true);
    setSelected(form);
  };

  const closePanel = () => { setSelected(null); setFullscreen(false); };

  const openCreate = () => {
    setFormData({ name: "", description: "", href: "", active: true });
    setEditingId(null);
    setModalMode("create");
  };

  const openEdit = (form: FormDef, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData({ name: form.name, description: form.description ?? "", href: form.href ?? "", active: form.active });
    setEditingId(form.id);
    setModalMode("edit");
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("¿Eliminar este formulario?")) return;
    await FormServices.DeleteForm(id).catch(() => {});
    setForms((prev) => prev.filter((f) => f.id !== id));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (modalMode === "create") {
        const res = await FormServices.CreateForm(formData);
        const created = await res.json().catch(() => ({ ...formData, id: Date.now().toString() }));
        setForms((prev) => [...prev, created]);
      } else if (editingId) {
        await FormServices.UpdateForm(editingId, formData);
        setForms((prev) => prev.map((f) => f.id === editingId ? { ...f, ...formData } : f));
      }
      setModalMode(null);
    } catch {
      alert("Error al guardar el formulario.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        .fp-root { min-height:100vh; background:#060b14; font-family:'DM Sans',sans-serif; color:#c8d6e8; padding:40px 48px; }
        .fp-header-row { display:flex; align-items:center; gap:14px; margin-bottom:6px; }
        .fp-header-icon { width:42px; height:42px; border-radius:12px; background:linear-gradient(135deg,#3b82f622,#3b82f644); border:1px solid #3b82f644; display:flex; align-items:center; justify-content:center; font-size:20px; }
        .fp-title { margin:0; font-size:28px; font-weight:800; font-family:'Sora',sans-serif; color:#e8edf5; letter-spacing:-0.5px; }
        .fp-subtitle { margin:0; font-size:14px; color:#3d5060; margin-left:56px; margin-bottom:32px; }
        .fp-stats { display:flex; gap:16px; margin-bottom:32px; }
        .fp-stat { background:#0a111e; border:1px solid #1e2d45; border-radius:14px; padding:18px 24px; flex:1; position:relative; overflow:hidden; }
        .fp-stat::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:var(--c); }
        .fp-stat-val { font-size:30px; font-weight:800; font-family:'Sora',sans-serif; color:var(--c); }
        .fp-stat-label { font-size:11px; color:#3d5060; font-weight:700; margin-top:2px; text-transform:uppercase; letter-spacing:.08em; }
        .fp-controls { display:flex; align-items:center; gap:12px; margin-bottom:28px; flex-wrap:wrap; }
        .fp-search-wrap { position:relative; flex:1; min-width:200px; max-width:360px; }
        .fp-search-icon { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#3d5060; pointer-events:none; }
        .fp-search { width:100%; box-sizing:border-box; padding:0 14px 0 38px; height:42px; background:#0a111e; border:1px solid #1e2d45; border-radius:10px; color:#c8d6e8; font-size:14px; outline:none; font-family:'DM Sans',sans-serif; transition:border-color .15s; }
        .fp-search:focus { border-color:#3b82f6; }
        .fp-count { font-size:13px; color:#3d5060; }
        .fp-btn-create { margin-left:auto; padding:0 18px; height:42px; background:linear-gradient(135deg,#3b82f6,#1d4ed8); border:none; border-radius:10px; color:#fff; font-size:14px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; display:flex; align-items:center; gap:8px; transition:opacity .15s; }
        .fp-btn-create:hover { opacity:.85; }
        .fp-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:20px; }
        .fp-card { background:#0a111e; border:1px solid #1e2d45; border-radius:18px; padding:24px; position:relative; overflow:hidden; display:flex; flex-direction:column; gap:16px; transition:transform .2s,box-shadow .2s,border-color .2s; cursor:pointer; }
        .fp-card.active:hover { transform:translateY(-4px); box-shadow:0 20px 52px rgba(0,0,0,.45); border-color:var(--c-border); }
        .fp-card.inactive { opacity:.5; cursor:default; }
        .fp-card-glow { position:absolute; top:-40px; right:-40px; width:110px; height:110px; border-radius:50%; background:radial-gradient(circle, var(--c-glow) 0%, transparent 70%); pointer-events:none; opacity:.3; }
        .fp-card-top { display:flex; align-items:flex-start; justify-content:space-between; }
        .fp-card-icon { width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg, var(--c-from), var(--c-to)); display:flex; align-items:center; justify-content:center; font-size:22px; box-shadow:0 6px 20px rgba(0,0,0,.3); }
        .fp-badge { display:inline-flex; align-items:center; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:600; }
        .fp-badge-active { background:#10b98115; color:#10b981; border:1px solid #10b98130; }
        .fp-badge-inactive { background:#e05c5c12; color:#e05c5c; border:1px solid #e05c5c30; }
        .fp-card-name { font-size:15px; font-weight:700; color:#e8edf5; font-family:'Sora',sans-serif; margin:0 0 4px; }
        .fp-card-desc { font-size:13px; color:#5a6a85; line-height:1.55; margin:0; flex:1; }
        .fp-card-footer { display:flex; align-items:center; justify-content:space-between; padding-top:6px; border-top:1px solid #111d2e; }
        .fp-card-cta { font-size:13px; font-weight:700; color:var(--c-from); display:flex; align-items:center; gap:5px; }
        .fp-card-actions { display:flex; gap:6px; }
        .fp-card-btn { background:none; border:1px solid #1e2d45; color:#5a6a85; cursor:pointer; padding:4px 10px; border-radius:6px; font-size:12px; font-family:'DM Sans',sans-serif; transition:all .15s; }
        .fp-card-btn:hover { border-color:#3b82f644; color:#e8edf5; }
        .fp-card-btn.delete:hover { border-color:#ef444444; color:#ef4444; }
        .fp-empty { grid-column:1/-1; text-align:center; padding:80px 0; color:#2a3d58; }
        .fp-skeleton { background:#0a111e; border:1px solid #1e2d45; border-radius:18px; height:180px; animation:fpPulse 1.4s ease-in-out infinite; }
        .fp-panel-overlay { position:fixed; inset:0; z-index:200; background:rgba(5,8,16,.86); backdrop-filter:blur(6px); display:flex; align-items:stretch; justify-content:flex-end; animation:fpFadeIn .2s ease; }
        .fp-panel { width:min(960px,95vw); height:100vh; background:#080d18; border-left:1px solid #1e2d45; display:flex; flex-direction:column; animation:fpSlideIn .28s cubic-bezier(.16,1,.3,1); }
        .fp-panel.fullscreen { width:100vw; border-left:none; }
        .fp-panel-header { padding:18px 24px; border-bottom:1px solid #1e2d45; display:flex; align-items:center; justify-content:space-between; flex-shrink:0; background:#0a111e; gap:16px; }
        .fp-panel-info { display:flex; align-items:center; gap:14px; min-width:0; }
        .fp-panel-name { font-size:15px; font-weight:700; color:#e8edf5; font-family:'Sora',sans-serif; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .fp-panel-sub { font-size:12px; color:#3d5060; margin-top:2px; }
        .fp-panel-actions { display:flex; gap:8px; }
        .fp-panel-btn { background:none; border:1px solid #1e2d45; color:#5a6a85; cursor:pointer; width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; transition:all .15s; }
        .fp-panel-btn:hover { border-color:#3b82f644; color:#e8edf5; }
        .fp-panel-close { background:none; border:1px solid #1e2d45; color:#5a6a85; cursor:pointer; font-size:20px; width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; transition:all .15s; }
        .fp-panel-close:hover { border-color:#3b82f644; color:#e8edf5; }
        .fp-panel-body { flex:1; position:relative; overflow:hidden; }
        .fp-iframe { width:100%; height:100%; border:none; display:block; transition:opacity .3s; }
        .fp-panel-loading { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:#3d5060; font-size:14px; pointer-events:none; }
        .fp-spinner { width:36px; height:36px; border:3px solid #1e2d45; border-top-color:#3b82f6; border-radius:50%; animation:fpSpin .7s linear infinite; }
        .fp-no-url { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; color:#3d5060; }
        .fp-modal-overlay { position:fixed; inset:0; z-index:300; background:rgba(5,8,16,.9); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; animation:fpFadeIn .2s ease; }
        .fp-modal { background:#0a111e; border:1px solid #1e2d45; border-radius:20px; padding:32px; width:min(500px,92vw); display:flex; flex-direction:column; gap:20px; }
        .fp-modal-title { font-size:18px; font-weight:800; color:#e8edf5; font-family:'Sora',sans-serif; }
        .fp-field label { display:block; font-size:12px; font-weight:700; color:#5a6a85; text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; }
        .fp-field input, .fp-field textarea, .fp-field select { width:100%; background:#060b14; border:1px solid #1e2d45; border-radius:10px; padding:10px 14px; color:#c8d6e8; font-size:14px; outline:none; font-family:'DM Sans',sans-serif; transition:border-color .15s; box-sizing:border-box; }
        .fp-field input:focus, .fp-field textarea:focus { border-color:#3b82f6; }
        .fp-field textarea { resize:vertical; min-height:72px; }
        .fp-modal-footer { display:flex; gap:10px; justify-content:flex-end; }
        .fp-btn-cancel { padding:0 18px; height:38px; background:none; border:1px solid #1e2d45; border-radius:8px; color:#5a6a85; font-size:14px; font-weight:600; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .15s; }
        .fp-btn-cancel:hover { border-color:#3b82f644; color:#c8d6e8; }
        .fp-btn-save { padding:0 20px; height:38px; background:linear-gradient(135deg,#3b82f6,#1d4ed8); border:none; border-radius:8px; color:#fff; font-size:14px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; transition:opacity .15s; }
        .fp-btn-save:disabled { opacity:.5; }
        @keyframes fpPulse { 0%,100%{opacity:.4} 50%{opacity:.8} }
        @keyframes fpFadeIn { from{opacity:0} to{opacity:1} }
        @keyframes fpSlideIn { from{transform:translateX(60px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes fpSpin { to{transform:rotate(360deg)} }
        @media(max-width:768px){ .fp-root{padding:24px 16px;} .fp-stats{flex-direction:column;} .fp-grid{grid-template-columns:1fr;} .fp-panel{width:100vw;} }
      `}</style>

      <div>
        <AppBar position="static" sx={{ bgcolor: "#0a111e", borderBottom: "1px solid #1e2d45", boxShadow: "none" }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" sx={{ zIndex: 10 }} onClick={() => setSidebarOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1, fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
              Formularios
            </Typography>
            <Button color="inherit" variant="outlined" size="small" onClick={() => router.push("/pages/portal")}>
              Portal
            </Button>
          </Toolbar>
        </AppBar>

        {sidebarOpen && <NavMenu sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}

        <div className="fp-root">
          <div style={{ marginBottom: 36 }}>
            <div className="fp-header-row">
              <div className="fp-header-icon">📋</div>
              <h1 className="fp-title">Formularios</h1>
            </div>
            <p className="fp-subtitle">Gestiona los formularios disponibles en el sistema</p>
          </div>

          <div className="fp-stats">
            {[
              { label: "Total", value: forms.length, color: "#3b82f6" },
              { label: "Activos", value: activeCount, color: "#10b981" },
              { label: "Inactivos", value: forms.length - activeCount, color: "#e05c5c" },
            ].map((s) => (
              <div key={s.label} className="fp-stat" style={{ "--c": s.color } as React.CSSProperties}>
                <div className="fp-stat-val">{loading ? "—" : s.value}</div>
                <div className="fp-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="fp-controls">
            <div className="fp-search-wrap">
              <span className="fp-search-icon">🔍</span>
              <input className="fp-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar formulario…" />
            </div>
            <span className="fp-count">{filtered.length} formulario{filtered.length !== 1 ? "s" : ""}</span>
            <button className="fp-btn-create" onClick={openCreate}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              Nuevo formulario
            </button>
          </div>

          <div className="fp-grid">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="fp-skeleton" />)
              : filtered.length === 0
              ? <div className="fp-empty"><div style={{ fontSize: 52, marginBottom: 14 }}>📭</div><div style={{ fontSize: 15 }}>No se encontraron formularios</div></div>
              : filtered.map((form, i) => {
                  const { from, to } = CARD_COLORS[i % CARD_COLORS.length];
                  return (
                    <div
                      key={form.id}
                      className={`fp-card ${form.active ? "active" : "inactive"}`}
                      style={{ "--c-from": from, "--c-to": to, "--c-glow": from, "--c-border": `${from}55` } as React.CSSProperties}
                      onClick={() => openForm(form)}
                    >
                      <div className="fp-card-glow" />
                      <div className="fp-card-top">
                        <div className="fp-card-icon">📋</div>
                        <span className={`fp-badge ${form.active ? "fp-badge-active" : "fp-badge-inactive"}`}>
                          {form.active ? "● Activo" : "○ Inactivo"}
                        </span>
                      </div>
                      <div>
                        <p className="fp-card-name">{form.name}</p>
                        <p className="fp-card-desc">{form.description ?? "Sin descripción"}</p>
                      </div>
                      <div className="fp-card-footer">
                        <span className="fp-card-cta">
                          {form.active ? "Abrir formulario" : "Inactivo"}
                        </span>
                        <div className="fp-card-actions">
                          <button className="fp-card-btn" onClick={(e) => openEdit(form, e)}>Editar</button>
                          <button className="fp-card-btn delete" onClick={(e) => handleDelete(form.id, e)}>Eliminar</button>
                        </div>
                      </div>
                    </div>
                  );
                })
            }
          </div>
        </div>
      </div>

      {/* Side panel */}
      {selected && (
        <div className="fp-panel-overlay" onClick={(e) => e.target === e.currentTarget && closePanel()}>
          <div className={`fp-panel${fullscreen ? " fullscreen" : ""}`}>
            <div className="fp-panel-header">
              <div className="fp-panel-info">
                <span style={{ fontSize: 22 }}>📋</span>
                <div>
                  <div className="fp-panel-name">{selected.name}</div>
                  <div className="fp-panel-sub">Vista del formulario</div>
                </div>
              </div>
              <div className="fp-panel-actions">
                <button className="fp-panel-btn" onClick={() => setFullscreen((f) => !f)}>
                  {fullscreen ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                    </svg>
                  )}
                </button>
                <button className="fp-panel-close" onClick={closePanel}>×</button>
              </div>
            </div>
            <div className="fp-panel-body">
              {!selected.href ? (
                <div className="fp-no-url">
                  <div style={{ fontSize: 40 }}>🔗</div>
                  <div style={{ fontSize: 14 }}>Este formulario no tiene URL configurada</div>
                </div>
              ) : (
                <>
                  {iframeLoading && (
                    <div className="fp-panel-loading">
                      <div className="fp-spinner" />
                      <span>Cargando formulario…</span>
                    </div>
                  )}
                  <iframe
                    src={selected.href}
                    className="fp-iframe"
                    style={{ opacity: iframeLoading ? 0 : 1 }}
                    onLoad={() => setIframeLoading(false)}
                    title={selected.name}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit modal */}
      {modalMode && (
        <div className="fp-modal-overlay" onClick={(e) => e.target === e.currentTarget && setModalMode(null)}>
          <div className="fp-modal">
            <div className="fp-modal-title">{modalMode === "create" ? "Nuevo formulario" : "Editar formulario"}</div>

            <div className="fp-field">
              <label>Nombre</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                placeholder="Nombre del formulario"
              />
            </div>

            <div className="fp-field">
              <label>Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData((d) => ({ ...d, description: e.target.value }))}
                placeholder="Descripción breve"
              />
            </div>

            <div className="fp-field">
              <label>URL del formulario</label>
              <input
                type="url"
                value={formData.href}
                onChange={(e) => setFormData((d) => ({ ...d, href: e.target.value }))}
                placeholder="https://..."
              />
            </div>

            <div className="fp-field">
              <label>Estado</label>
              <select
                value={formData.active ? "true" : "false"}
                onChange={(e) => setFormData((d) => ({ ...d, active: e.target.value === "true" }))}
              >
                <option value="true">Activo</option>
                <option value="false">Inactivo</option>
              </select>
            </div>

            <div className="fp-modal-footer">
              <button className="fp-btn-cancel" onClick={() => setModalMode(null)}>Cancelar</button>
              <button className="fp-btn-save" disabled={saving || !formData.name} onClick={handleSave}>
                {saving ? "Guardando…" : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
