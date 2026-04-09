import { API_BASE_URL } from "../config";
const API_URL = `${API_BASE_URL}/locations`;

export async function getLocations() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function getLocationById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function createLocation(loc) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(loc)
  });
  return res.json();
}

export async function updateLocation(id, loc) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(loc)
  });
  return res.json();
}

export async function deleteLocation(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
