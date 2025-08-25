import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    city: "",
    salary: "",
    department_id: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3001/employee", values)
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <form on onSubmit={handleSubmit}>
          <h2>Add Employee</h2>

          <div className="mb-2">
            <label htmlFor="">Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="form-control"
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Email</label>
            <input
              type="email"
              placeholder="Enter-Email"
              className="form-control"
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">City</label>
            <input
              type="text"
              placeholder="Enter City"
              className="form-control"
              onChange={(e) => setValues({ ...values, city: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Salary</label>
            <input
              type="number"
              placeholder="Enter Salary"
              className="form-control"
              onChange={(e) => setValues({ ...values, salary: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Department</label>
            <input
              type="number"
              placeholder="Enter Department"
              className="form-control"
              onChange={(e) =>
                setValues({ ...values, department_id: e.target.value })
              }
            />
          </div>

          <button className="btn btn-success">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Create;
