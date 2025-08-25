import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddDepartment() {
  const [department, setDepartment] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    axios
      .post("http://localhost:3001/auth/add_department", {
        name: department,
      })
      .then((res) => {
        if (res.data.status) {
          navigate("/dashboard/department");
        } else {
          alert(res.data.error || "Failed to add department");
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center h-75 ">
      <div className="p-3 rounded w-25 border ">
        <h2>Add Department</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="department">
              <strong>Department</strong>
            </label>
            <input
              type="text"
              placeholder="Enter Department"
              onChange={(e) => setDepartment(e.target.value)}
              className="form-control "
              autoComplete="off"
              value={department}
            />
          </div>

          <button type="submit" className="btn btn-success w-100 mb-2">
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddDepartment;
