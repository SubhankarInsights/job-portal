import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jobs"
      );

      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ marginTop: "20px" }}>
        Latest Jobs
      </h1>

      {jobs.map((job) => (
        <div className="job-card" key={job._id}>
          <h2>{job.title}</h2>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary}
          </p>

          <p>{job.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;