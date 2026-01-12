import { useEffect, useState } from "react";
import { getLeads, deleteLead } from "../api/leadService";
import LeadForm from "../components/LeadForm";

function Leads() {
  const [leads, setLeads] = useState([]);

  const load = () => {
    getLeads().then(res => setLeads(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container mt-3">
      <h3>Leads</h3>

      <LeadForm onSuccess={load} />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Person</th>
            <th>Source</th>
            <th>Status</th>
            <th>Revenue</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {leads.map(l => (
            <tr key={l._id}>
              <td>{l.person?.name}</td>
              <td>{l.source}</td>
              <td>{l.status}</td>
              <td>₹{l.revenue}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteLead(l._id).then(load)}
                >Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leads;
