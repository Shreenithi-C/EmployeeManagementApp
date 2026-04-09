import React, { useEffect, useState } from "react";
import { getDepartmentById } from "../../services/departmentService";
import { useParams, useNavigate } from "react-router-dom";

function DepartmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);

  useEffect(() => {
    async function loadDept() {
      const data = await getDepartmentById(id);
      setDepartment(data);
    }
    loadDept();
  }, [id]);

  if (!department) return <p>Loading...</p>;

  return (
    <div className="detail-card">
      <h2>Department Details</h2>
      <p><strong>Name:</strong> {department.deptName}</p>
      <p><strong>Budget:</strong> {department.budget}</p>
      {department.location && (
        <p><strong>Location:</strong> {department.location.city}, {department.location.state}, {department.location.country}</p>
      )}
      <h3>Employees</h3>
      <ul>
        {department.employees && department.employees.map(emp => (
          <li key={emp.empId}>{emp.empName} – {emp.email}</li>
        ))}
      </ul>
      <button className="back" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default DepartmentDetail;
