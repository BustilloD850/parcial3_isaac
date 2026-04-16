function CentroDescargas() {
  return (
    <div
      style={{
        backgroundColor: "#f2f4f6",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "420px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>Centro de Descargas</h1>

        <p style={{ marginBottom: "30px", color: "#555" }}>
          Haz clic en los botones para obtener tus archivos PDF.
        </p>

        <a
          href="/pdfs/react_basico.pdf"
          download
          style={{
            display: "block",
            backgroundColor: "#0d6efd",
            color: "white",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          COMANDOS BÁSICOS DE REACT
        </a>

        <a
          href="/pdfs/ieee.pdf"
          download
          style={{
            display: "block",
            backgroundColor: "#198754",
            color: "white",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ISO / ESTANDAR IEEE
        </a>

        <a
          href="/pdfs/codigo_curp.pdf"
          download
          style={{
            display: "block",
            backgroundColor: "#212529",
            color: "white",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          CODIGO CURP
        </a>

        <a
          href="/pdfs/codigo_dificultad_6.pdf"
          download
          style={{
            display: "block",
            backgroundColor: "#212529",
            color: "white",
            padding: "12px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          CÓDIGO PYTHON ALGORITMO SHA-256
        </a>
        <a
  href="/"
  style={{
    display: "block",
    marginTop: "25px",
    backgroundColor: "#6c757d",
    color: "white",
    padding: "12px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  }}
>
  ⬅ Volver a la página principal
</a>

      </div>
    </div>
  );
}

export default CentroDescargas;