import { useState, useEffect } from "react";
import { getPersons } from "../api/personService";
import { createLead } from "../api/leadService";

function LeadForm({ onSuccess }) {
  const [persons, setPersons] = useState([]);
  const [data, setData] = useState({
    person: "",
    source: "LinkedIn",
    status: "New",
    revenue: 0,
    notes: "",
  });

  useEffect(() => {
    getPersons().then(res => setPersons(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createLead(data);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-3">

      <select
        className="form-select mb-2"
        value={data.person}
        onChange={(e) => setData({ ...data, person: e.target.value })}
        required
      >
        <option value="">Select Person</option>
        {persons.map(p => (
          <option key={p._id} value={p._id}>{p.name}</option>
        ))}
      </select>

      <select
        className="form-select mb-2"
        value={data.source}
        onChange={(e) => setData({ ...data, source: e.target.value })}
      >
        <option>LinkedIn</option>
        <option>Website</option>
        <option>Referral</option>
        <option>Campus</option>
        <option>Other</option>
      </select>

      <select
        className="form-select mb-2"
        value={data.status}
        onChange={(e) => setData({ ...data, status: e.target.value })}
      >
        <option>New</option>
        <option>Contacted</option>
        <option>Converted</option>
        <option>Dropped</option>
      </select>

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Revenue"
        value={data.revenue}
        onChange={(e) => setData({ ...data, revenue: e.target.value })}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Notes"
        value={data.notes}
        onChange={(e) => setData({ ...data, notes: e.target.value })}
      />

      <button className="btn btn-primary">Add Lead</button>
    </form>
  );
}

export default LeadForm;
