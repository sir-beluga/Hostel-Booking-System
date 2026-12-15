import { api } from "./client";

export function getHostels() {
  return api("/hostels");
}

export function createHostel(data) {
  return api("/hostels", { method: "POST", body: data });
}

export function updateHostel(id, data) {
  return api(`/hostels/${id}`, { method: "PUT", body: data });
}

export function deleteHostel(id) {
  return api(`/hostels/${id}`, { method: "DELETE" });
}
