import React, { useEffect, useState } from "react";
import { getLocationById } from "../../services/locationService";
import { useParams, useNavigate } from "react-router-dom";

function LocationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);

  useEffect(() => {
    async function loadLocation() {
      const data = await getLocationById(id);
      setLocation(data);
    }
    loadLocation();
  }, [id]);

  if (!location) return <p>Loading...</p>;

  return (
    <div className="detail-card">
      <h2>Location Details</h2>
      <p><strong>City:</strong> {location.city}</p>
      <p><strong>State:</strong> {location.state}</p>
      <p><strong>Country:</strong> {location.country}</p>
      <h3>Departments</h3>
      <ul>
        {location.departments && location.departments.map(dept => (
          <li key={dept.deptId}>{dept.deptName} – Budget: {dept.budget}</li>
        ))}
      </ul>
      <button className="back" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default LocationDetail;
