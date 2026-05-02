import { useState } from "react";

export default function Jobs() {
  const jobs = [
    { id: 1, title: "Frontend Developer", skills: ["react", "js"] },
    { id: 2, title: "Data Analyst", skills: ["python", "sql"] }
  ];

  const [search, setSearch] = useState("");
  const [applied, setApplied] = useState([]);

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  const applyJob = (job) => {
    setApplied([...applied, job]);
    alert("Applied Successfully!");
  };

  return (
    <div>
      <h2>Jobs</h2>

      <input
        placeholder="Search job"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(job => (
        <div key={job.id} style={{ border: "1px solid black", margin: 10 }}>
          <h3>{job.title}</h3>
          <p>Skills: {job.skills.join(", ")}</p>
          <button onClick={() => applyJob(job)}>Apply</button>
        </div>
      ))}
    </div>
  );
}
