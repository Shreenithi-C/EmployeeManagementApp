import React, { useEffect, useState } from "react";
import { getEmployeeById } from "../../services/employeeService";
import { useParams, useNavigate } from "react-router-dom";

function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    async function loadEmployee() {
      const data = await getEmployeeById(id);
      setEmployee(data);
    }
    loadEmployee();
  }, [id]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="detail-card">
      <h2>Employee Details</h2>
      <p><strong>Name:</strong> {employee.empName}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Phone:</strong> {employee.phone}</p>
      <p><strong>Salary:</strong> {employee.salary}</p>
      <p><strong>Hire Date:</strong> {employee.hireDate}</p>
      <p><strong>Status:</strong> {employee.status}</p>
      {employee.department && (
        <>
          <p><strong>Department:</strong> {employee.department.deptName}</p>
          {employee.department.location && (
            <p><strong>Location:</strong> {employee.department.location.city}, {employee.department.location.state}, {employee.department.location.country}</p>
          )}
        </>
      )}
      <button className="back" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default EmployeeDetail;
