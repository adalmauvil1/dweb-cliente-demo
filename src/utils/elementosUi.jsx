export function crearFilasGrupos(grupos) {

  const filas = [];
  for (const grupo of grupos) {
    filas.push(
      <li key={grupo.id} className="tarjeta-js fila-grupo">
        <img className="imagen-grupo"
          src={'data:image/jpeg;base64,' + grupo.imagenBase64}
          alt={'Imagen de ' + grupo.nombre} />
        <div className="datos-grupo">
            <span>{grupo.nombre}</span>
          <a className="enlace-festival" href={'/detalle?id=' + grupo.id}>Ver detalle</a>
        </div>
      </li>
    );
  }
    return filas;
}

export function crearFilasIntegrantes(integrantes) {
  const filas = [];
  for (const integrante of integrantes) {
    filas.push(<li key={integrante.id}>{integrante.nombre}</li>);
  }

  return filas;
}