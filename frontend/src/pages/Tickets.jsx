import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getTickets,
  deleteTicket,
  updateTicketStatus,
} from "../services/api";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(data);
    } catch (error) {
      console.error("Error loading tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTicket(id);

      setTickets(
        tickets.filter((ticket) => ticket.id !== id)
      );
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleResolve = async (id) => {
    try {
      await updateTicketStatus(id);

      setTickets(
        tickets.map((ticket) =>
          ticket.id === id
            ? { ...ticket, status: "Resolved" }
            : ticket
        )
      );
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const filteredTickets = tickets.filter(
    (ticket) =>
      ticket.ticket_text
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      ticket.priority
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      ticket.status
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>Tickets Dashboard</h1>

      <div style={{ marginBottom: "20px" }}>
        <Link to="/">Dashboard</Link>{" | "}
        <Link to="/tickets">Tickets</Link>{" | "}
        <Link to="/classify">Classify Ticket</Link>{" | "}
        <Link to="/create">Create Ticket</Link>
      </div>

      <p>Total Tickets: {filteredTickets.length}</p>

      <input
        type="text"
        placeholder="Search tickets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      {loading ? (
        <p>Loading tickets...</p>
      ) : filteredTickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Issue</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.employee_id}</td>
                <td>{ticket.ticket_text}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.status}</td>

                <td>
                  <button
                    onClick={() => handleResolve(ticket.id)}
                    style={{
                      background: "green",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                      marginRight: "10px",
                    }}
                  >
                    Resolve
                  </button>

                  <button
                    onClick={() => handleDelete(ticket.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Tickets;