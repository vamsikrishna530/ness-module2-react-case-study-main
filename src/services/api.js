const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured. Add it to your .env file.");
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const hasJson = response.headers.get("content-type")?.includes("application/json");
  const payload = hasJson ? await response.json() : null;

  if (!response.ok) {
    const message = payload?.message || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }

  return payload;
}

export function getDestinations() {
  return request("/destinations");
}

export function generateTrip(data) {
  return request("/trips/generate", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function saveTrip(data) {
  return request("/trips", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getTrips(filters = {}) {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.destination) {
    params.set("destination", filters.destination);
  }

  const query = params.toString();
  return request(`/trips${query ? `?${query}` : ""}`);
}

export function getTripById(id) {
  return request(`/trips/${id}`);
}

export function updateTrip(id, data) {
  return request(`/trips/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteTrip(id) {
  return request(`/trips/${id}`, { method: "DELETE" });
}

export function getAlternatives(id, activityId, reason) {
  return request(`/trips/${id}/activities/${activityId}/alternatives`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}
