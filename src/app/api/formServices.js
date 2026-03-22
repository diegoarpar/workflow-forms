// Form Definitions
async function GetForms() {
  return fetch("/api/forms/definitions", { method: "GET" });
}
async function GetFormById(id) {
  return fetch(`/api/forms/definitions/${id}`, { method: "GET" });
}
async function CreateForm(data) {
  return fetch("/api/forms/definitions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
async function UpdateForm(id, data) {
  return fetch(`/api/forms/definitions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
async function DeleteForm(id) {
  return fetch(`/api/forms/definitions/${id}`, { method: "DELETE" });
}

// Form Submissions
async function GetSubmissions(formId) {
  const url = formId
    ? `/api/forms/submissions?formId=${formId}`
    : "/api/forms/submissions";
  return fetch(url, { method: "GET" });
}
async function GetSubmissionById(id) {
  return fetch(`/api/forms/submissions/${id}`, { method: "GET" });
}
async function CreateSubmission(data) {
  return fetch("/api/forms/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
async function UpdateSubmission(id, data) {
  return fetch(`/api/forms/submissions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
async function DeleteSubmission(id) {
  return fetch(`/api/forms/submissions/${id}`, { method: "DELETE" });
}

// Form-Workflow associations
async function GetFormWorkflows(formId) {
  const url = formId
    ? `/api/forms/form-workflows?formId=${formId}`
    : "/api/forms/form-workflows";
  return fetch(url, { method: "GET" });
}
async function AssociateFormWorkflow(data) {
  return fetch("/api/forms/form-workflows", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
async function DeleteFormWorkflow(id) {
  return fetch(`/api/forms/form-workflows/${id}`, { method: "DELETE" });
}

export default {
  GetForms, GetFormById, CreateForm, UpdateForm, DeleteForm,
  GetSubmissions, GetSubmissionById, CreateSubmission, UpdateSubmission, DeleteSubmission,
  GetFormWorkflows, AssociateFormWorkflow, DeleteFormWorkflow,
};
