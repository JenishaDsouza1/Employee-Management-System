import React from "react";
import axios from "axios";
axios.defaults.withCredentials = true;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    axios
      .post("http://localhost:3001/auth/adminlogin", values, {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.loginStatus) {
          navigate("/dashboard");
        } else {
          setError(res.data.Error);
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 ">
      <div className="p-3 rounded w-25 border ">
        <div className="text-danger">{error && error}</div>

        <h2>Login Page</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              className="form-control "
              autoComplete="off"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              onChange={(e) =>
                setValues({ ...values, password: e.target.value })
              }
              className="form-control "
            />
          </div>

          <div className="mb-1">
            <input type="checkbox" name="tick" id="tick" className="me-2" />
            <label htmlFor="password">Agree to our Terms & Conditions</label>
          </div>

          <button type="submit" className="btn btn-success w-100 ">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
