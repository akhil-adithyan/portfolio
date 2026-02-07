function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "HTML & CSS",
    "Java",
    "AI & Data Science",
  ]

  return (
    <section>
      <h2>Skills</h2>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {skills.map((skill) => (
          <span
            key={skill}
            style={{
              padding: "10px 18px",
              backgroundColor: "#1e293b",
              borderRadius: "20px",
              color: "#38bdf8",
              fontSize: "0.9rem",
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Skills
