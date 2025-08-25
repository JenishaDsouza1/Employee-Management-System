const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const cors = require("cors");

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

const { router: adminRouter } = require("./Routes/AdminRoute.js");
app.use("/auth", adminRouter);

app.listen(3001, () => {
  console.log("Server Running");
});
