import { useEffect, useState } from "react";
import api from "../api/axiosClient";

const STATUSES = ["New", "Contacted", "Converted", "Dropped"];

function Pipeline() {
  const [leads, setLeads] = useState([]);

  const loadLeads = async () => {
    const res = await api.get("/api/leads");
    setLeads(res.data);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  return (
    <div className="d-flex gap-3 p-3">
      {STATUSES.map(status => (
        <div key={status} className="border p-2 rounded" style={{ width: "25%" }}>
          <h6 className="text-center bg-dark text-white p-1">{status}</h6>

          {leads
            .filter(l => l.status === status)
            .map(l => (
              <div key={l._id} className="p-2 my-2 rounded border bg-light">
                <b>{l.person?.name}</b>
                <div className="small">Source: {l.source}</div>
                <div className="small">Revenue: ₹{l.revenue}</div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default Pipeline;
