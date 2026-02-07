function Header() {
  return (
    <header
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f172a, #020617)",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3.5rem", marginBottom: "10px" }}>
        Akhil Adithyan
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#94a3b8" }}>
        React Developer | AI & Robotics Enthusiast
      </p>
    </header>
  )
}

export default Header
