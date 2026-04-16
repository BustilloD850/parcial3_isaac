import React from "react";
import ReactDOM from "react-dom/client";
import Proyecto from "./proyecto1";
import CentroDescargas from "./descargas";
import Dashboard from "./Dashboard";
import Metodologias from "./metodologias";
import Login from "./login"; // 👈 importar
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));

if (window.location.pathname === "/descargas") {
  root.render(<CentroDescargas />);
} 
else if (window.location.pathname === "/metodologias") {
  root.render(<Metodologias />);
} 
else {
  root.render(<Proyecto />);
}