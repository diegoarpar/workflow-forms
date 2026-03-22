async function GetTenant() {
  return await fetch("/api/tenant", { method: "GET" });
}

async function GetTenantById(id) {
  return await fetch(`/api/tenant/${id}`, { method: "GET" });
}

export default { GetTenant, GetTenantById };
