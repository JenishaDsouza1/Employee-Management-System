import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function Home() {
  const [adminCount, setAdminCount] = useState();
  const [employeeCount, setEmployeeCount] = useState();
  const [salary, setSalary] = useState();
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    admin_count();
    employee_count();
    total_salary();
    AdminRecords();
  }, []);

  const AdminRecords = () => {
    axios
      .get("http://localhost:3001/auth/admin_records")
      .then((res) => {
        if (res.data.status) {
          setAdmins(res.data.Result);
        }
      })
      .catch((err) => console.log(err));
  };

  const admin_count = () => {
    axios
      .get("http://localhost:3001/auth/adminCount")
      .then((res) => {
        if (res.data.status) {
          setAdminCount(res.data.count);
        }
      })
      .catch((err) => console.log(err));
  };

  const employee_count = () => {
    axios
      .get("http://localhost:3001/auth/employeeCount")
      .then((res) => {
        if (res.data.status) {
          setEmployeeCount(res.data.count);
        }
      })
      .catch((err) => console.log(err));
  };

  const total_salary = () => {
    axios
      .get("http://localhost:3001/auth/salary")
      .then((res) => {
        if (res.data.status) {
          setSalary(res.data.salary);
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <div className="p-3 d-flex justify-content-around mt-3">
        <div className="px-3 pt-2 pb-3 border shadow-sm w-25">
          <div className="text-center pb-1">
            <h4>Admin</h4>
          </div>
          <hr />
          <div className="d-flex justify-content-around">
            <h5>Total: {adminCount}</h5>
          </div>
        </div>
        <div className="px-3 pt-2 pb-3 border shadow-sm w-25">
          <div className="text-center pb-1">
            <h4>Employee</h4>
          </div>
          <hr />
          <div className="d-flex justify-content-around">
            <h5>Total: {employeeCount}</h5>
          </div>
        </div>
        <div className="px-3 pt-2 pb-3 border shadow-sm w-25">
          <div className="text-center pb-1">
            <h4>Salary</h4>
          </div>
          <hr />
          <div className="d-flex justify-content-around">
            <h5>Total: {salary}</h5>
          </div>
        </div>
      </div>

      {/* List of admin  */}
      <div className="mt-4 px-5 pt-3">
        <h3>List of Admins</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{a.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
