import { useEffect, useState } from "react";
import api from "../api/axiosClient";

function Dashboard() {
  const [counts, setCounts] = useState({
    persons: 0,
    leads: 0,
    revenue: 0,
    status: {}
  });

  const loadData = async () => {
    try {
      const persons = await api.get("/api/persons"); // Correct path
      const leads = await api.get("/api/leads");     // Correct path

      const revenueSum = leads.data.reduce((acc, l) => acc + (l.revenue || 0), 0);

      const statusCount = leads.data.reduce((acc, l) => {
        acc[l.status] = (acc[l.status] || 0) + 1;
        return acc;
      }, {});

      setCounts({
        persons: persons.data.length,
        leads: leads.data.length,
        revenue: revenueSum,
        status: statusCount
      });
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="page-container">
      <h2 className="text-center fw-bold mb-2">CRM Dashboard</h2>
      <p className="text-center text-muted mb-4">Quick overview of your leads and contacts</p>

      <div className="row g-3 justify-content-center">
        <div className="col-md-3">
          <div className="card p-3 text-center shadow-sm">
            <h5>Total Persons</h5>
            <h2>{counts.persons}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 text-center shadow-sm">
            <h5>Total Leads</h5>
            <h2>{counts.leads}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 text-center shadow-sm">
            <h5>Total Revenue</h5>
            <h2>₹{counts.revenue}</h2>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h5>Lead Status</h5>
        <ul className="list-group">
          {Object.keys(counts.status).length === 0 && (
            <li className="list-group-item">No leads yet</li>
          )}
          {Object.keys(counts.status).map((key) => (
            <li key={key} className="list-group-item d-flex justify-content-between">
              {key} <span>{counts.status[key]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
