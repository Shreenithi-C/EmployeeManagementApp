import React, { useState, useEffect } from "react";
import { createLocation, updateLocation, getLocationById } from "../../services/locationService";

function LocationForm({ onLocationSaved, editId }) {
  const [form, setForm] = useState({ city: "", state: "", country: "" });

  useEffect(() => {
    async function loadLoc() {
      if (editId) {
        const data = await getLocationById(editId);
        setForm(data);
      }
    }
    loadLoc();
  }, [editId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let savedLoc;
    if (editId) {
      savedLoc = await updateLocation(editId, form);
    } else {
      savedLoc = await createLocation(form);
    }
    onLocationSaved(savedLoc);
    setForm({ city: "", state: "", country: "" });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
      <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
      <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
      <button type="submit">{editId ? "Update Location" : "Add Location"}</button>
    </form>
  );
}

export default LocationForm;
