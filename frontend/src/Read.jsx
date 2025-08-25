import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

function Read() {
  const { id } = useParams();
  const [employee, setEmployee] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/read/" + id)
      .then((res) => {
        console.log(res);
        setEmp(res.data[0]);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <div className="p-2">
          <h2>Employee Detail</h2>
          <h2>{employee.name}</h2>
          <h2>{employee.id}</h2>
          <h2>{employee.email}</h2>
          <h2>{employee.city}</h2>
          <h2>{employee.salary}</h2>
          <h2>{employee.department_id}</h2>
        </div>
        <Link to="/" className="btn btn-primary me-2">
          Back
        </Link>

        <Link to={`/edit/${employee.id}`} className="btn btn-info">
          Edit
        </Link>
      </div>
    </div>
  );
}

export default Read;
