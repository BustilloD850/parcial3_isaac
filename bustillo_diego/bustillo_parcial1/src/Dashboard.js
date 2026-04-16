import profile from "./Bdiego.jpg";

function Dashboard({ user, logout }) {
  return (
    <div
      style={{
        backgroundColor: "#2b2f36",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        textAlign: "center",
        paddingTop: "40px",
      }}
    >
      <img
        src={user?.photoURL || profile}
        alt="perfil"
        style={{ width: "180px", borderRadius: "50%" }}
      />

      <h1>Bienvenido(a), {user?.displayName}</h1>

      <h2>EVALUACIÓN PARCIAL 3</h2>

      {/* 🔥 BOTONES EN COLUMNA */}
      <div
        style={{
          marginTop: "40px",
          display: "flex",
          flexDirection: "column", // 👈 ESTO LOS PONE UNO ABAJO DEL OTRO
          gap: "15px",
          alignItems: "center",
        }}
      >
        <button
        onClick={() =>
            window.open("/pdfs/ERS%20diego%20bustillo.pdf", "_blank")
        }
        style={{ padding: "10px 20px", width: "300px" }}
        >
        DESCARGAR DOCUMENTO ERS DEL PROYECTO
        </button>

        <button
        onClick={() =>
            window.open(
            "https://biblioteca-python.atlassian.net/jira/software/projects/GEAR/boards/34",
            "_blank"
            )
        }
        style={{ padding: "10px 20px", width: "300px" }}
        >
        TABLERO JIRA PROYECTO SIBA
        </button>

        <button
          onClick={logout}
          style={{
            padding: "10px 20px",
            width: "300px",
            background: "red",
            color: "white",
          }}
        >
          CERRAR SESIÓN
        </button>
      </div>
    </div>
  );
}

export default Dashboard;