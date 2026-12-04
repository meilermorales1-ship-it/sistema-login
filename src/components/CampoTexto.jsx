
function CampoTexto({
  tipo,
  nombre,
  valor,
  alCambiar,
  placeholder
}) {
  return (
    <input
      type={tipo}
      name={nombre}
      value={valor}
      onChange={alCambiar}
      placeholder={placeholder}
      required
    />
  );
}

export default CampoTexto;
