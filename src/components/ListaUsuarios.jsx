
import { useEffect, useState } from "react";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function obtenerUsuarios() {
      try {
        const respuesta = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron obtener los usuarios");
        }

        const datos = await respuesta.json();

        setUsuarios(datos);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    }

    obtenerUsuarios();
  }, []);

  if (cargando) {
    return <p>Cargando usuarios...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section className="usuarios">
      <h2>Usuarios obtenidos mediante API GET</h2>

      <p className="total-usuarios">
        Total de usuarios: {usuarios.length}
      </p>

      <div className="lista-usuarios">
        {usuarios.map((usuario) => (
          <article className="tarjeta-usuario" key={usuario.id}>
            <h3>{usuario.name}</h3>
            <p><strong>Correo:</strong> {usuario.email}</p>
            <p><strong>Ciudad:</strong> {usuario.address.city}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ListaUsuarios;
