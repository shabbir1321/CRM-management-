import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import PersonForm from "../components/PersonForm";

function Persons() {
  const [persons, setPersons] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadPersons = async () => {
    const res = await api.get("/api/persons");
    setPersons(res.data);
    setEditing(null);
  };

  const handleDelete = async (id) => {
    await api.delete(`/api/persons/${id}`);
    loadPersons();
  };

  useEffect(() => {
    loadPersons();
  }, []);

  return (
    <div>
      <h3>Persons</h3>

      <PersonForm onSaved={loadPersons} editing={editing} />

      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th width="150">Actions</th>
          </tr>
        </thead>
        <tbody>
          {persons.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2"
                  onClick={() => setEditing(p)}>Edit</button>
                <button className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Persons;
