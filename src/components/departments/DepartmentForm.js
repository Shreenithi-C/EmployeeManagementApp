import React, { useState, useEffect } from "react";
import { createDepartment, updateDepartment, getDepartmentById } from "../../services/departmentService";

function DepartmentForm({ onDepartmentSaved, editId }) {
  const [form, setForm] = useState({
    deptName: "",
    budget: "",
    location: { locationId: "" }
  });

  const [locations, setLocations] = useState([]);

  // Load locations for dropdown
  useEffect(() => {
    async function loadLocations() {
      const res = await fetch("http://localhost:8080/locations");
      const data = await res.json();
      setLocations(data);
    }
    loadLocations();
  }, []);

  // Load department for edit
  useEffect(() => {
    async function loadDept() {
      if (editId) {
        const data = await getDepartmentById(editId);
        setForm({
          deptName: data.deptName || "",
          budget: data.budget || "",
          location: data.location
            ? { locationId: String(data.location.locationId) }
            : { locationId: "" }
        });
      }
    }
    loadDept();
  }, [editId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "locationId") {
      setForm({ ...form, location: { locationId: String(value) } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let savedDept;
    if (editId) {
      savedDept = await updateDepartment(editId, { ...form, deptId: editId });
    } else {
      savedDept = await createDepartment(form);
    }
    onDepartmentSaved(savedDept);

    // Reset form
    setForm({
      deptName: "",
      budget: "",
      location: { locationId: "" }
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <input name="deptName" placeholder="Department Name" value={form.deptName} onChange={handleChange} />
      <input name="budget" placeholder="Budget" value={form.budget} onChange={handleChange} />

      {/* Location dropdown with pre-selected value */}
      <select
        name="locationId"
        value={form.location.locationId}
        onChange={handleChange}
      >
        <option value="">Select Location</option>
        {locations.map(l => (
          <option key={l.locationId} value={String(l.locationId)}>
            {l.city}, {l.state}
          </option>
        ))}
      </select>

      <button type="submit">{editId ? "Update Department" : "Add Department"}</button>
    </form>
  );
}

export default DepartmentForm;
