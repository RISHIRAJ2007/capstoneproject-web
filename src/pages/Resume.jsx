import { useState } from "react";

export default function Resume() {
  const [text, setText] = useState("");

  const skills = ["react", "python", "sql", "ml"];

  const matched = skills.filter(skill =>
    text.toLowerCase().includes(skill)
  );

  const percentage = (matched.length / skills.length) * 100;

  return (
    <div>
      <h2>Resume Analyzer</h2>

      <textarea
        rows="6"
        cols="50"
        placeholder="Paste your resume text"
        onChange={(e) => setText(e.target.value)}
      />

      <h3>Match: {percentage.toFixed(0)}%</h3>

      <p>Matched Skills: {matched.join(", ")}</p>
      <p>
        Missing Skills:{" "}
        {skills.filter(s => !matched.includes(s)).join(", ")}
      </p>
    </div>
  );
}
