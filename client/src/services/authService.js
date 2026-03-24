const BASE = "http://localhost:5000/api/auth";

export const saveToken   = (token) => localStorage.setItem("tourism_token", token);
export const getToken    = ()      => localStorage.getItem("tourism_token");
export const removeToken = ()      => localStorage.removeItem("tourism_token");

export const getMe = async () => {
  const token = getToken();
  if (!token) return null;
  try {
    const res = await fetch(`${BASE}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) { removeToken(); return null; }
    const data = await res.json();
    return data.user;
  } catch {
    removeToken();
    return null;
  }
};

export const logout = () => removeToken();