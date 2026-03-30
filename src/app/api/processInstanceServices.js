import axios from "axios";
import URL_Services from "../config/url.config";

const hostServices = URL_Services.URL_Workflowmanager();

async function InitProcess(data) {
  return axios.post(
    hostServices + "/workflowmanager/processInstance/initProcessInstance",
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

async function GetHistory(data) {
  return axios.post(
    hostServices + "/workflowmanager/processInstance/getHistory",
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

async function GetDiagram(data) {
  return axios.post(
    hostServices + "/workflowmanager/processInstance/diagram/",
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

async function GetRequestNumber(data) {
  return axios.post(
    hostServices + "/workflowmanager/numberService/getProcessNumber",
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

async function CreateInstance(data) {
  return axios.post(
    "/api/workflow/process/instance",
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

async function CompleteTask(taskId, data) {
  return axios.post(
    `/api/workflow/process/task/complete/${taskId}`,
    data,
    { headers: { "Content-Type": "application/json" } }
  ).then((res) => res.data);
}

export default { InitProcess, GetHistory, GetDiagram, GetRequestNumber, CreateInstance, CompleteTask };
