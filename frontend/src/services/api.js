const API_URL = "http://127.0.0.1:8000";

export const getTickets = async () => {
  const response = await fetch(`${API_URL}/tickets/`);

  if (!response.ok) {
    throw new Error("Failed to fetch tickets");
  }

  return await response.json();
};

export const deleteTicket = async (id) => {
  const response = await fetch(`${API_URL}/tickets/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete ticket");
  }

  return await response.json();
};

export const updateTicketStatus = async (id) => {
  const response = await fetch(`${API_URL}/tickets/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: "Resolved",
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update ticket");
  }

  return await response.json();
};

export const getAnalytics = async () => {
  const response = await fetch(`${API_URL}/analytics`);

  if (!response.ok) {
    throw new Error("Failed to fetch analytics");
  }

  return await response.json();
};