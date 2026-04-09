import React, { useState, useEffect } from "react";
import { createEmployee, updateEmployee, getEmployeeById } from "../../services/employeeService";

function EmployeeForm({ onEmployeeSaved, editId }) {
  const [form, setForm] = useState({
    empName: "",
    email: "",
    phone: "",
    salary: "",
    hireDate: "",
    status: "",
    department: { deptId: "" }
  });

  const [departments, setDepartments] = useState([]);

  // Load departments for dropdown
  useEffect(() => {
    async function loadDepartments() {
      const res = await fetch("http://localhost:8080/departments");
      const data = await res.json();
      setDepartments(data);
    }
    loadDepartments();
  }, []);

  // Load employee for edit
  useEffect(() => {
    async function loadEmployee() {
      if (editId) {
        const data = await getEmployeeById(editId);
        setForm({
          empName: data.empName || "",
          email: data.email || "",
          phone: data.phone || "",
          salary: data.salary || "",
          hireDate: data.hireDate || "",
          status: data.status || "",
          department: data.department
            ? { deptId: String(data.department.deptId) }
            : { deptId: "" }
        });
      }
    }
    loadEmployee();
  }, [editId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "deptId") {
      setForm({ ...form, department: { deptId: String(value) } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let savedEmp;
    if (editId) {
      savedEmp = await updateEmployee(editId, { ...form, empId: editId });
    } else {
      savedEmp = await createEmployee(form);
    }
    onEmployeeSaved(savedEmp);

    // Reset form
    setForm({
      empName: "",
      email: "",
      phone: "",
      salary: "",
      hireDate: "",
      status: "",
      department: { deptId: "" }
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <input name="empName" placeholder="Name" value={form.empName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} />
      <input name="hireDate" placeholder="Hire Date (YYYY-MM-DD)" value={form.hireDate} onChange={handleChange} />
      <input name="status" placeholder="Status" value={form.status} onChange={handleChange} />

      {/* Department dropdown with pre-selected value */}
      <select
        name="deptId"
        value={form.department.deptId}
        onChange={handleChange}
      >
        <option value="">Select Department</option>
        {departments.map(d => (
          <option key={d.deptId} value={String(d.deptId)}>
            {d.deptName}
          </option>
        ))}
      </select>

      <button type="submit">{editId ? "Update Employee" : "Add Employee"}</button>
    </form>
  );
}

export default EmployeeForm;
