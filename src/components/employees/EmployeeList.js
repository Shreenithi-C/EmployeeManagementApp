import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../../services/employeeService";
import EmployeeForm from "./EmployeeForm";
import { Link } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getEmployees();
      setEmployees(data);
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    setEmployees(employees.filter(emp => emp.empId !== id));
  };

  const handleEmployeeSaved = (savedEmp) => {
    if (editId) {
      setEmployees(employees.map(emp =>
        emp.empId === savedEmp.empId ? savedEmp : emp
      ));
      setEditId(null);
    } else {
      setEmployees([...employees, savedEmp]);
    }
  };

  return (
    <div className="employee-section">
      <h2 className="section-title">Employees</h2>
      <EmployeeForm onEmployeeSaved={handleEmployeeSaved} editId={editId} />
      <ul className="employee-list">
        {employees.map(emp => (
          <li key={emp.empId} className="employee-card">
            <span>{emp.empName} - {emp.email}</span>
            <div className="actions">
              <button className="delete" onClick={() => handleDelete(emp.empId)}>Delete</button>
              <button className="edit" onClick={() => setEditId(emp.empId)}>Edit</button>
              <Link to={`/employees/${emp.empId}`}>
                <button className="view">View Details</button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeList;


// import React, { useEffect, useState } from "react";
// import { getEmployees, deleteEmployee } from "../../services/employeeService";
// import EmployeeForm from "./EmployeeForm";
// import { Link } from "react-router-dom";

// function EmployeeList() {
//   const [employees, setEmployees] = useState([]);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       const data = await getEmployees();
//       setEmployees(data);
//     }
//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteEmployee(id);
//     setEmployees(employees.filter(emp => emp.empId !== id));
//   };

//   const handleEmployeeSaved = (savedEmp) => {
//     if (editId) {
//       setEmployees(employees.map(emp =>
//         emp.empId === savedEmp.empId ? savedEmp : emp
//       ));
//       setEditId(null); // reset edit mode
//     } else {
//       setEmployees([...employees, savedEmp]);
//     }
//   };

//   return (
//     <div>
//       <h2>Employees</h2>
//       <EmployeeForm onEmployeeSaved={handleEmployeeSaved} editId={editId} />
//       <ul>
//         {employees.map(emp => (
//           <li key={emp.empId}>
//             {emp.empName} - {emp.email}
//             <button onClick={() => handleDelete(emp.empId)}>Delete</button>
//             <button onClick={() => setEditId(emp.empId)}>Edit</button>
//             {/* ✅ New View Details link */}
//             <Link to={`/employees/${emp.empId}`}>
//               <button>View Details</button>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// export default EmployeeList;
