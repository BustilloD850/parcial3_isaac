import { useEffect, useState } from "react";
import { signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { auth, provider } from "./firebase";
import Dashboard from "./Dashboard";

import foto from "./Bdiego.jpg";

function Proyecto() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const loginGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  if (user) {
    return <Dashboard user={user} logout={logout} />;
  }

  return (
    <div
      style={{
        backgroundColor: "#2b2f36",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        textAlign: "center",
        paddingTop: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // ✅ CENTRA TODO
      }}
    >
      <img src={foto} alt="Avatar" style={{ width: "360px" }} />

      <h1>Evaluación parcial 1</h1>

      <h2>Alumno(a): Bustillo Aguirre Diego Alberto</h2>

      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#3cdfff", marginTop: "20px" }}
      >
        LINKEDIN
      </a>

      <a href="/descargas" style={{ color: "#3cdfff", marginTop: "15px" }}>
        DOCUMENTACION PARCIAL 1
      </a>

      <a href="/metodologias" style={{ color: "#3cdfff", marginTop: "15px" }}>
        DOCUMENTACION PARCIAL 2
      </a>

      <div style={{ marginTop: "auto", padding: "30px" }}>
        <button
          onClick={loginGoogle}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            margin: "0 auto",
          }}
        >
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="google"
            style={{ width: "20px" }}
          />
          Iniciar sesión con Google
        </button>
      </div>
    </div>
  );
}

export default Proyecto;