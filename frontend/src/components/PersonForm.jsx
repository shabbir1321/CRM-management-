import { useState, useEffect } from "react";
import api from "../api/axiosClient";

function PersonForm({ onSaved, editing }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing?._id) {
      await api.put(`/api/persons/${editing._id}`, form);
    } else {
      await api.post("/api/persons", form);
    }

    setForm({ name: "", email: "", phone: "" });
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit} className="row g-2">
      <div className="col">
        <input className="form-control" placeholder="Name"
        value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} required />
      </div>
      <div className="col">
        <input className="form-control" placeholder="Email"
        value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
      </div>
      <div className="col">
        <input className="form-control" placeholder="Phone"
        value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} />
      </div>
      <div className="col">
        <button className="btn btn-primary w-100">
          {editing ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}

export default PersonForm;
