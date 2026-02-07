function Projects() {
  return (
    <section>
      <h2>Projects</h2>

      <div style={{ display: "grid", gap: "25px", marginTop: "20px" }}>
        <div
          style={{
            backgroundColor: "#020617",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>Music Recommendation System</h3>
          <p>
            A Spotify-like music recommendation system where users select songs
            and receive intelligent recommendations.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#020617",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>Smart Home with CAN Bus</h3>
          <p>
            A smart home automation system with system monitoring and diagnostics
            using CAN bus communication.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Projects
