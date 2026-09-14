import { useState } from "react";
import { Link } from "react-router-dom";
function ClassifyTicket() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  <div style={{ marginBottom: "20px" }}>
  <Link to="/">Dashboard</Link>{" | "}
  <Link to="/tickets">Tickets</Link>{" | "}
  <Link to="/classify">Classify Ticket</Link>
</div>

  const classifyTicket = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/classify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employee_id: 101,
          ticket_text: text,
          priority: "High",
          status: "Open",
        }),
      });

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Ticket Classification</h1>

      <textarea
        rows="5"
        cols="60"
        placeholder="Enter ticket text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <br />

      <button onClick={classifyTicket}>
        Classify Ticket
      </button>

      <br />
      <br />

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            backgroundColor: "#f8f9fa",
          }}
        >
          <h3>Classification Result</h3>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default ClassifyTicket;