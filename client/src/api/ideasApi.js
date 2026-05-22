const BASE = import.meta.env.VITE_API_URL || "/api";

const post = async (path, body) => {
  const res  = await fetch(`${BASE}${path}`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};

export const ideasApi = {
  /** Multi-agent pipeline — returns { success, data: { idea, market, finance, branding, mvp, _meta } } */
  generate: (params) => post("/agents/run", params),
};
