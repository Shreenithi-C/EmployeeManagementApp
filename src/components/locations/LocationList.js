import React, { useEffect, useState } from "react";
import { getLocations, deleteLocation } from "../../services/locationService";
import LocationForm from "./LocationForm";
import { Link } from "react-router-dom";

function LocationList() {
  const [locations, setLocations] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getLocations();
      setLocations(data);
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteLocation(id);
    setLocations(locations.filter(l => l.locationId !== id));
  };

  const handleLocationSaved = (savedLoc) => {
    if (editId) {
      setLocations(locations.map(l => l.locationId === savedLoc.locationId ? savedLoc : l));
      setEditId(null);
    } else {
      setLocations([...locations, savedLoc]);
    }
  };

  return (
    <div className="location-section">
      <h2 className="section-title">Locations</h2>
      <LocationForm onLocationSaved={handleLocationSaved} editId={editId} />
      <ul className="location-list">
        {locations.map(l => (
          <li key={l.locationId} className="location-card">
            <span>{l.city}, {l.state}, {l.country}</span>
            <div className="actions">
              <button className="delete" onClick={() => handleDelete(l.locationId)}>Delete</button>
              <button className="edit" onClick={() => setEditId(l.locationId)}>Edit</button>
              <Link to={`/locations/${l.locationId}`}>
                <button className="view">View Details</button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LocationList;


// import React, { useEffect, useState } from "react";
// import { getLocations, deleteLocation } from "../../services/locationService";
// import LocationForm from "./LocationForm";
// import { Link } from "react-router-dom";

// function LocationList() {
//   const [locations, setLocations] = useState([]);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       const data = await getLocations();
//       setLocations(data);
//     }
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteLocation(id);
//     setLocations(locations.filter(l => l.locationId !== id));
//   };

//   const handleLocationSaved = (savedLoc) => {
//     if (editId) {
//       setLocations(locations.map(l => l.locationId === savedLoc.locationId ? savedLoc : l));
//       setEditId(null);
//     } else {
//       setLocations([...locations, savedLoc]);
//     }
//   };

//   return (
//     <div>
//       <h2>Locations</h2>
//       <LocationForm onLocationSaved={handleLocationSaved} editId={editId} />
//       <ul>
//         {locations.map(l => (
//           <li key={l.locationId}>
//             {l.city}, {l.state}, {l.country}
//             <button onClick={() => handleDelete(l.locationId)}>Delete</button>
//             <button onClick={() => setEditId(l.locationId)}>Edit</button>
//             {/* ✅ New View Details link */}
//             <Link to={`/locations/${l.locationId}`}>
//               <button>View Details</button>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default LocationList;
