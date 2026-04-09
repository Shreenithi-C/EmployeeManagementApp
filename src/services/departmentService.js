import { API_BASE_URL } from "../config";
const API_URL = `${API_BASE_URL}/departments`;

// GET all departments
export async function getDepartments() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch departments");
  return res.json();
}

// GET department by ID
export async function getDepartmentById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch department");
  return res.json();
}

// POST new department
export async function createDepartment(dept) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dept),
  });
  if (!res.ok) throw new Error("Failed to create department");
  return res.json();
}

// PUT update department
export async function updateDepartment(id, dept) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dept),
  });
  if (!res.ok) throw new Error("Failed to update department");
  // Handle 204 No Content
  return res.status === 204 ? {} : res.json();
}

// DELETE department
export async function deleteDepartment(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete department");
}
