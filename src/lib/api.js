export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`/api/proxy${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.msg || "Something went wrong.");
  }

  return data;
}
