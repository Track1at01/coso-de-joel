import { obtenerUsuario } from "./storage.js";

const API_URL = "http://localhost:3000/api";

export async function request(endpoint, options = {}) {
  const usuario = obtenerUsuario();
  const headers = {
    "Content-Type": "application/json",
  };

  if (usuario) {
    headers["x-auth"] = "authenticated";
  }

  const response = await fetch(API_URL + endpoint, {
    headers,
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error del servidor");
  }

  return data;
}
