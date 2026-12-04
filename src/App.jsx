
import { useState } from "react";
import "./App.css";

import CampoTexto from "./components/CampoTexto";
import Boton from "./components/Boton";
import ListaUsuarios from "./components/ListaUsuarios";

function App() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mensaje, setMensaje] = useState("");

  function iniciarSesion(evento) {
    evento.preventDefault();

    setMensaje(`Bienvenido. Correo ingresado: ${correo}`);
  }

  return (
    <div className="contenedor">
      <form className="login" onSubmit={iniciarSesion}>
        <h1>Iniciar sesión</h1>
        <p>Bienvenido a Sistema Login</p>

        <CampoTexto
          tipo="email"
          nombre="correo"
          valor={correo}
          alCambiar={(evento) => setCorreo(evento.target.value)}
          placeholder="Correo electrónico"
        />

        <CampoTexto
          tipo={mostrarContrasena ? "text" : "password"}
          nombre="contrasena"
          valor={contrasena}
          alCambiar={(evento) => setContrasena(evento.target.value)}
          placeholder="Contraseña"
        />

        <Boton
          texto={mostrarContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
          tipo="button"
          alHacerClick={() => setMostrarContrasena(!mostrarContrasena)}
          color="#475569"
        />

        <Boton
          texto="Ingresar"
          tipo="submit"
          color="#2563eb"
        />

        {mensaje && <p className="mensaje">{mensaje}</p>}
      </form>

      {/* Componente que consulta la API mediante GET */}
      <ListaUsuarios />
    </div>
  );
}

export default App;
