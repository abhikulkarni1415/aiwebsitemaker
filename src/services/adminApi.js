const ADMIN_TOKEN_KEY = "admin_session_token";

export function getStoredAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
}

export function clearStoredAdminToken() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export async function loginAdmin({ loginId, password }) {
  const response = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ loginId, password }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || "Unable to login as admin.");
  }

  const token = String(data?.token || "");
  if (!token) {
    throw new Error("Admin token is missing in login response.");
  }

  localStorage.setItem(ADMIN_TOKEN_KEY, token);
  return data?.admin || null;
}

export async function fetchAdminProfile() {
  const token = getStoredAdminToken();
  if (!token) {
    return null;
  }

  const response = await fetch("/api/admin/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    clearStoredAdminToken();
    return null;
  }

  const data = await response.json();
  return data?.admin || null;
}
