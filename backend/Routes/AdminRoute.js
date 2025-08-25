const express = require("express");
const { pool } = require("../utils/db.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const router = express.Router();

router.post("/adminlogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM admin WHERE email=$1 AND password=$2",
      [email, password]
    );

    if (result.rows.length > 0) {
      const admin = result.rows[0];

      const token = jwt.sign(
        { role: "admin", email: admin.email, id: admin.id },
        "JWT_SECRET_KEY",
        { expiresIn: "1d" }
      );

      res.cookie("token", token);
      return res.json({ loginStatus: true });
    } else {
      return res.json({ loginStatus: false, Error: "Wrong email or password" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ loginStatus: false, Error: "Query error" });
  }
});

router.get("/department", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM department");

    return res.json({ status: true, Result: result.rows });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.post("/add_department", async (req, res) => {
  try {
    const { name } = req.body;

    const result = await pool.query(
      "INSERT INTO department (name) VALUES ($1)",
      [name]
    );

    return res.json({ status: true });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.post("/add_employee", async (req, res) => {
  try {
    const { name, email, password, salary, address, department_id } = req.body;
    const hashed = await bcrypt.hash(req.body.password, 10);

    const result = await pool.query(
      "INSERT INTO employee (name, email, password, salary, address, department_id) VALUES ($1,$2,$3,$4,$5,$6)",
      [name, email, hashed, salary, address, department_id]
    );

    return res.json({ status: true });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/employee", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employee");

    return res.json({ status: true, Result: result.rows });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/employee/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "SELECT id, name, email, salary, address, department_id FROM employee WHERE id=$1",
      [id]
    );

    return res.json({ status: true, Result: result.rows });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.put("/edit_employee/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, salary, address, department_id } = req.body;

    const result = await pool.query(
      "UPDATE employee SET name=$1, email=$2, salary=$3, address=$4, department_id=$5 WHERE id=$6",
      [name, email, salary, address, department_id, id]
    );

    return res.json({ status: true });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.delete("/delete_employee/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query("DELETE FROM employee WHERE id=$1", [id]);

    return res.json({ status: true });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/adminCount", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(id) as admin from admin");

    return res.json({ status: true, count: result.rows[0].admin });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/employeeCount", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT COUNT(id) as employee from employee"
    );

    return res.json({ status: true, count: result.rows[0].employee });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/salary", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT SUM(salary) as salary from employee"
    );

    return res.json({ status: true, salary: result.rows[0].salary });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/admin_records", async (req, res) => {
  try {
    const result = await pool.query("SELECT id,name,email FROM admin");

    return res.json({ status: true, Result: result.rows });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ status: false, error: "Query error" });
  }
});

router.get("/logout", (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax", // or "none" if you use cross-site cookies
      secure: false, // set to true if using https
    });
    return res.json({ status: true, message: "Logged out successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: false, error: "Logout failed" });
  }
});

module.exports = { router };
