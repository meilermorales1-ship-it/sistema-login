
function Boton({ texto, tipo, alHacerClick, color }) {
  return (
    <button
      type={tipo}
      onClick={alHacerClick}
      style={{ backgroundColor: color }}
    >
      {texto}
    </button>
  );
}

export default Boton;
