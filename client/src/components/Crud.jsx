// Reusable list + form for one API resource. Admins can create, edit and delete;
// other users only read.
import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

const labels = { title: "Title", firstname: "First name", lastname: "Last name", email: "Email",
  completion: "Completion date", description: "Description", contactNumber: "Contact number", message: "Message" };
const inputTypes = { email: "email", completion: "date" };

export default function Crud({ resource, heading, fields }) {
  const { user, isAdmin } = useAuth();
  const empty = Object.fromEntries(fields.map((field) => [field, ""]));
  const [items, setItems] = useState([]);
  const [values, setValues] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const load = () => api(`/api/${resource}`).then(setItems).catch((err) => setError(err.message));
  useEffect(() => { load(); }, [resource, user]);

  const reset = () => { setValues(empty); setEditingId(null); };
  const run = async (action) => {
    try { setError(""); await action(); reset(); await load(); } catch (err) { setError(err.message); }
  };
  const submit = (event) => {
    event.preventDefault();
    run(() => api(`/api/${resource}${editingId ? `/${editingId}` : ""}`, editingId ? "PUT" : "POST", values));
  };
  const edit = (item) => {
    setEditingId(item._id);
    document.getElementById(`${resource}-${fields[0]}`).scrollIntoView({ behavior: "smooth", block: "center" });
    setValues(Object.fromEntries(fields.map((f) => [f, f === "completion" ? item[f]?.slice(0, 10) : item[f] || ""])));
  };

  return (
    <section className="section">
      <div className="container narrow">
        <h2>{heading}</h2>
        {error && <p className="field-error" role="alert">{error}</p>}
        {items.length === 0 && <p>No records yet.</p>}
        <ul className="record-list">
          {items.map((item) => (
            <li key={item._id} className="experience-card">
              {fields.map((f) => item[f] && (
                <p key={f}><strong>{labels[f]}:</strong> {f === "completion" ? item[f].slice(0, 10) : item[f]}</p>
              ))}
              {isAdmin && (
                <div className="button-row">
                  <button type="button" className="button button-secondary" onClick={() => edit(item)}>Edit</button>
                  <button type="button" className="button button-secondary"
                    onClick={() => window.confirm("Delete this record?") && run(() => api(`/api/${resource}/${item._id}`, "DELETE"))}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
        {isAdmin && (
          <form className="contact-form" onSubmit={submit}>
            <h3>{editingId ? "Edit record" : "Add record"}</h3>
            {fields.map((f) => (
              <div className="form-field" key={f}>
                <label htmlFor={`${resource}-${f}`}>{labels[f]}</label>
                <input id={`${resource}-${f}`} type={inputTypes[f] || "text"} value={values[f]}
                  required={!["description", "contactNumber", "message"].includes(f)}
                  onChange={(e) => setValues({ ...values, [f]: e.target.value })} />
              </div>
            ))}
            <div className="button-row">
              <button className="button button-primary">{editingId ? "Save changes" : "Create"}</button>
              {editingId && <button type="button" className="button button-secondary" onClick={reset}>Cancel</button>}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
