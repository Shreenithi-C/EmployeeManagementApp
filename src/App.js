import React from "react";
import './styles/App.scss';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Employee components
import EmployeeList from "./components/employees/EmployeeList";
import EmployeeForm from "./components/employees/EmployeeForm";
import EmployeeDetail from "./components/employees/EmployeeDetail";

// Department components
import DepartmentList from "./components/departments/DepartmentList";
import DepartmentForm from "./components/departments/DepartmentForm";
import DepartmentDetail from "./components/departments/DepartmentDetail";

// Location components
import LocationList from "./components/locations/LocationList";
import LocationForm from "./components/locations/LocationForm";
import LocationDetail from "./components/locations/LocationDetail";

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1 className="app-title">Employee Management System</h1>

        {/* Navigation Menu */}
        <nav className="nav-bar">
          <Link to="/employees" className="nav-link">Employees</Link>
          <Link to="/departments" className="nav-link">Departments</Link>
          <Link to="/locations" className="nav-link">Locations</Link>
        </nav>

        {/* Routes */}
        <Routes>
          {/* Employees */}
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/new" element={<EmployeeForm />} />
          <Route path="/employees/:id" element={<EmployeeDetail />} />

          {/* Departments */}
          <Route path="/departments" element={<DepartmentList />} />
          <Route path="/departments/new" element={<DepartmentForm />} />
          <Route path="/departments/:id" element={<DepartmentDetail />} />

          {/* Locations */}
          <Route path="/locations" element={<LocationList />} />
          <Route path="/locations/new" element={<LocationForm />} />
          <Route path="/locations/:id" element={<LocationDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
