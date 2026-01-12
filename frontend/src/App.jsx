import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Persons from "./pages/person";
import Leads from "./pages/lead";
import Pipeline from "./pages/Pipeline";



function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">CRM</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Dashboard</Link>
          <Link className="nav-link" to="/person">Persons</Link>
          <Link className="nav-link" to="/lead">Leads</Link>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/person" element={<Persons />} />
          <Route path="/lead" element={<Leads />} />
          <Route path="/pipeline" element={<Pipeline />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
