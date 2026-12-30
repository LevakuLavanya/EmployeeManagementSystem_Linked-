import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(error);
    }

    if (!error.response) {
      return Promise.reject(
        new Error("Could not reach the server. Check that the backend is running."),
      );
    }

    const { data } = error.response;
    const detail =
      typeof data === "string"
        ? data.trim()
        : data?.message || data?.error || "";

    return Promise.reject(
      new Error(
        detail || `The request failed (${error.response.status}). Please try again.`,
      ),
    );
  },
);

const EMPLOYEE_ENDPOINT = "/employee";

function toEmployeeView(record) {
  return {
    id: record.id,
    name: record.name ?? "",
    age: record.age ?? "",
    email: record.email ?? "",
    salary: record.salary ?? "",
  };
}

export async function getEmployees() {
  const { data } = await api.get(EMPLOYEE_ENDPOINT);
  if (!Array.isArray(data)) {
    throw new Error("The server returned an unexpected employee list.");
  }
  return data.map(toEmployeeView);
}

export async function createEmployee(employee) {
  await api.post(EMPLOYEE_ENDPOINT, employee);
}

export async function updateEmployee(id, employee) {
  await api.put(`${EMPLOYEE_ENDPOINT}/${encodeURIComponent(id)}`, employee);
}

export async function removeEmployee(id) {
  await api.delete(`${EMPLOYEE_ENDPOINT}/${encodeURIComponent(id)}`);
}
