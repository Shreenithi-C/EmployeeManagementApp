import { API_BASE_URL } from "../config";
const API_URL = `${API_BASE_URL}/employees`;

// GET all employees
export async function getEmployees() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json();
}

// GET employee by ID
export async function getEmployeeById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch employee");
  return res.json();
}

// POST new employee
export async function createEmployee(employee) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!res.ok) throw new Error("Failed to create employee");
  return res.json();
}

// PUT update employee
export async function updateEmployee(id, employee) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!res.ok) throw new Error("Failed to update employee");
  // Some backends return 204 No Content for PUT — handle that:
  return res.status === 204 ? {} : res.json();
}

// DELETE employee
export async function deleteEmployee(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete employee");
}
