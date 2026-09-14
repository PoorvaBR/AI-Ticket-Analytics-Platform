import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import ClassifyTicket from "./pages/ClassifyTicket";
import CreateTicket from "./pages/CreateTicket";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/classify" element={<ClassifyTicket />} />
        <Route path="/create" element={<CreateTicket />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;