import React, { useState } from "react";
import "./App.css";

import cascadaImg from "./assets/cascada.jpg";
import modeloImg from "./assets/modelov.png";
import agilImg from "./assets/agile.png";
import scrumImg from "./assets/scrum.webp";
import kanbanImg from "./assets/kanban.jpg";
import xpImg from "./assets/xp.png";
import hibridasImg from "./assets/hibridas.png";

function Metodologias() {

  const [modalAbierto, setModalAbierto] = useState(false);
  const [tituloModal, setTituloModal] = useState("");
  const [imagenModal, setImagenModal] = useState(null);

  const abrirModal = (titulo, imagen) => {
    setTituloModal(titulo);
    setImagenModal(imagen);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
  };

  const irAJira = () => {
    window.open(
      "https://biblioteca-python.atlassian.net/jira/software/projects/KAN/boards/1",
      "_blank"
    );
  };

  const regresarMenu = () => {
    window.location.href = "/";
  };

  return (
    <div className="contenedor">

      <h1>METODOLOGÍAS DE DESARROLLO DE SW</h1>

      <p className="descripcion">
        Las metodologías de desarrollo de software son un conjunto de técnicas y métodos organizativos que se aplican para diseñar soluciones de software informático.
        El objetivo de las distintas metodologías es el de intentar organizar los equipos de trabajo para que estos desarrollen las funciones de un programa de la mejor manera posible.
      </p>

      <h2>TIPOS DE METODOLOGÍAS</h2>

      <div className="botones">
        <button className="btn cascada"
          onClick={() => abrirModal("Vista de Cascada", cascadaImg)}>
          CASCADA
        </button>

        <button className="btn modelo"
          onClick={() => abrirModal("Vista de Modelo V", modeloImg)}>
          MODELO V
        </button>

        <button className="btn agil"
          onClick={() => abrirModal("Vista de Ágiles", agilImg)}>
          ÁGILES
        </button>

        <button className="btn scrum"
          onClick={() => abrirModal("Vista de Scrum", scrumImg)}>
          SCRUM
        </button>
      </div>

      <div className="botones">
        <button className="btn kanban"
          onClick={() => abrirModal("Vista de Kanban", kanbanImg)}>
          KANBAN
        </button>

        <button className="btn xp"
          onClick={() => abrirModal("Vista de XP", xpImg)}>
          XP
        </button>

        <button className="btn hibrida"
          onClick={() => abrirModal("Vista de Híbridas", hibridasImg)}>
          HÍBRIDAS
        </button>
      </div>

      <hr />

      <h3>LINK A TABLERO DE TRABAJO</h3>
      <button className="btn-jira" onClick={irAJira}>
        --- JIRA ---
      </button>

      <hr />

      <button className="btn-regresar" onClick={regresarMenu}>
        --- REGRESAR MENÚ PRINCIPAL ---
      </button>

      <hr />

      <p><b>"Every cloud has a silver lining"</b></p>
      <p><b>Alumno: Diego Bustillo</b></p>

      {modalAbierto && (
        <div className="overlay" onClick={cerrarModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>{tituloModal}</h3>
              <span className="close-btn" onClick={cerrarModal}>×</span>
            </div>

            <div className="modal-body">
              <img src={imagenModal} alt="Metodología" />
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Metodologias;