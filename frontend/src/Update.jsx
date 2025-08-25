import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3001/read/" + id)
      .then((res) => {
        console.log(res);
        setValues({
          ...values,
          name: res.data[0].name,
          email: res.data[0].email,
          city: res.data[0].city,
          salary: res.data[0].salary,
          department_id: res.data[0].department_id,
        });
      })
      .catch((err) => console.log(err));
  }, []);

  const [values, setValues] = useState({
    name: "",
    email: "",
    city: "",
    salary: "",
    department_id: "",
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:3001/read/" + id, values)
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-3">
        <form onSubmit={handleUpdate}>
          <h2>Update Employee</h2>

          <div className="mb-2">
            <label htmlFor="">Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="form-control"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Email</label>
            <input
              type="email"
              placeholder="Enter-Email"
              className="form-control"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">City</label>
            <input
              type="text"
              placeholder="Enter City"
              className="form-control"
              value={values.city}
              onChange={(e) => setValues({ ...values, city: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Salary</label>
            <input
              type="number"
              placeholder="Enter Salary"
              className="form-control"
              value={values.salary}
              onChange={(e) => setValues({ ...values, salary: e.target.value })}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="">Department</label>
            <input
              type="number"
              placeholder="Enter Department"
              className="form-control"
              value={values.department_id}
              onChange={(e) =>
                setValues({ ...values, department_id: e.target.value })
              }
            />
          </div>

          <button className="btn btn-success">Update</button>
        </form>
      </div>
    </div>
  );
}

export default Update;
