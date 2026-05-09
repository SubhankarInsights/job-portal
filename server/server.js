require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require(
  "./config/db"
);

const authRoutes = require(
  "./routes/authRoutes"
);

const jobRoutes = require(
  "./routes/jobRoutes"
);

const applicationRoutes = require(
  "./routes/applicationRoutes"
);

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/jobs",
  jobRoutes
);

app.use(
  "/api/applications",
  applicationRoutes
);

app.get("/", (req, res) => {
  res.send(
    "Job Portal API Running"
  );
});

app.listen(
  process.env.PORT,
  () => {
    console.log(
      `Server Running on ${process.env.PORT}`
    );
  }
);