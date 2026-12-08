// Small wrapper around fetch: sends JSON, adds the JWT and throws readable errors.
export async function api(path, method = "GET", body) {
  const session = JSON.parse(localStorage.getItem("session") || "null");
  const headers = { "Content-Type": "application/json" };
  if (session) headers.Authorization = `Bearer ${session.token}`;
  const response = await fetch(path, { method, headers, body: body && JSON.stringify(body) });
  const data = await response.json().catch(() => ({ error: "The server is not available" }));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
