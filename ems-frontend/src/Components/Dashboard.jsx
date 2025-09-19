import React from "react";
import EmployeeList from "./EmployeeList";
import "./Ems.css";
import { useNavigate } from "react-router-dom";

function Dashboard({ token }) {
    const navigate = useNavigate();

    const handleAddEmpClick = () =>{
        navigate("/add-employee")
        }
  return (
    <div className="container">
      <h2>Dashboard</h2>

      <div><button onClick = {handleAddEmpClick}>Add Employees</button></div>
      <EmployeeList token={token} />
    </div>
  );
}

export default Dashboard;
