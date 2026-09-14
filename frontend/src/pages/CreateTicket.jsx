import { useState } from "react";

function CreateTicket() {
  const [employeeId, setEmployeeId] = useState("");
  const [ticketText, setTicketText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Open");

  const createTicket = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/tickets/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employee_id: Number(employeeId),
          ticket_text: ticketText,
          priority: priority,
          status: status,
        }),
      });

      const data = await response.json();

      alert("Ticket Created Successfully!");
      console.log(data);

      setEmployeeId("");
      setTicketText("");
      setPriority("Medium");
      setStatus("Open");
    } catch (error) {
      console.error(error);
      alert("Error creating ticket");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Create Ticket</h1>

      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <br />
      <br />

      <textarea
        rows="5"
        cols="60"
        placeholder="Enter ticket issue..."
        value={ticketText}
        onChange={(e) => setTicketText(e.target.value)}
      />

      <br />
      <br />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <br />
      <br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Open</option>
        <option>Resolved</option>
      </select>

      <br />
      <br />

      <button onClick={createTicket}>
        Create Ticket
      </button>
    </div>
  );
}

export default CreateTicket;