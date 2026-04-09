import React, { useEffect, useState } from "react";
import { getDepartments, deleteDepartment } from "../../services/departmentService";
import DepartmentForm from "./DepartmentForm";
import { Link } from "react-router-dom";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getDepartments();
      setDepartments(data);
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteDepartment(id);
    setDepartments(departments.filter(d => d.deptId !== id));
  };

  const handleDepartmentSaved = (savedDept) => {
    if (editId) {
      setDepartments(departments.map(d =>
        d.deptId === savedDept.deptId ? savedDept : d
      ));
      setEditId(null);
    } else {
      setDepartments([...departments, savedDept]);
    }
  };

  return (
    <div className="department-section">
      <h2 className="section-title">Departments</h2>
      <DepartmentForm onDepartmentSaved={handleDepartmentSaved} editId={editId} />
      <ul className="department-list">
        {departments.map(d => (
          <li key={d.deptId} className="department-card">
            <span>{d.deptName} - Budget: {d.budget}</span>
            <div className="actions">
              <button className="delete" onClick={() => handleDelete(d.deptId)}>Delete</button>
              <button className="edit" onClick={() => setEditId(d.deptId)}>Edit</button>
              <Link to={`/departments/${d.deptId}`}>
                <button className="view">View Details</button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DepartmentList;


// import React, { useEffect, useState } from "react";
// import { getDepartments, deleteDepartment } from "../../services/departmentService";
// import DepartmentForm from "./DepartmentForm";
// import { Link } from "react-router-dom";

// function DepartmentList() {
//   const [departments, setDepartments] = useState([]);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       const data = await getDepartments();
//       setDepartments(data);
//     }
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteDepartment(id);
//     setDepartments(departments.filter(d => d.deptId !== id));
//   };

//   const handleDepartmentSaved = (savedDept) => {
//     if (editId) {
//       setDepartments(departments.map(d =>
//         d.deptId === savedDept.deptId ? savedDept : d
//       ));
//       setEditId(null); // reset edit mode
//     } else {
//       setDepartments([...departments, savedDept]);
//     }
//   };

//   return (
//     <div>
//       <h2>Departments</h2>
//       <DepartmentForm onDepartmentSaved={handleDepartmentSaved} editId={editId} />
//       <ul>
//         {departments.map(d => (
//           <li key={d.deptId}>
//             {d.deptName} - Budget: {d.budget}
//             <button onClick={() => handleDelete(d.deptId)}>Delete</button>
//             <button onClick={() => setEditId(d.deptId)}>Edit</button>
//             {/* ✅ New View Details link */}
//             <Link to={`/departments/${d.deptId}`}>
//               <button>View Details</button>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default DepartmentList;
