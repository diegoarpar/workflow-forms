async function LogIn(data) {
  return await fetch("/api/authentication/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function GetUser(data) {
  return await fetch("/api/authentication/users/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function CreateUser(data) {
  return await fetch("/api/authentication/users/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function UpdateUser(data) {
  return await fetch("/api/authentication/users/", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function ChangePassword(data) {
  return await fetch("/api/authentication/changePassword/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function GetRoles() {
  return await fetch("/api/authentication/roles", { method: "GET" });
}

async function GetTenant(data) {
  return await fetch("/api/tenant", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
}

export default {
  LogIn,
  GetUser,
  CreateUser,
  UpdateUser,
  ChangePassword,
  GetRoles,
  GetTenant,
};
