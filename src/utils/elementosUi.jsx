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

export function crearOpciones(opciones) {

  const filas = [];
  for (const opcion of opciones) {
      if (opcion == null) continue;

      let valor = opcion;
      let texto = opcion;

      if (typeof opcion === 'object') {
        valor = opcion.valor ?? opcion.codigo ?? opcion.id;
        texto = opcion.texto ?? opcion.nombre ?? opcion.descripcion ?? valor;
      }

      filas.push(
        <option key={valor} value={valor}>
          {texto}
        </option>
      );
    }
    return filas;
}
export function crearFilasActuaciones(actuaciones) {
  const filas = [];
  for (const actuacion of actuaciones) {
    filas.push(
      <li key={actuacion.id} className="tarjeta-js fila-agenda">
        <div>
          <strong>{actuacion.grupo}</strong>
          <p>{actuacion.fecha + ' · ' + actuacion.hora + ' · ' + actuacion.escenario}</p>
        </div>
      </li>
    );
  }

  return filas;
}

export function crearFilasActuacionesGrupos(actuaciones, grupoId) {
  const filas = [];
  for (const actuacion of actuaciones) {
      if (actuacion.grupoId === grupoId){
        filas.push(
          <li className="fila-agenda">
            <p>{actuacion.fecha + ' · ' + actuacion.hora +  ' · ' + actuacion.escenario}</p>
          </li>
        );
      }
  }
  return filas;
}

export function crearFilasEscenarios(agenda){
    const filas = [];
    for (const escenario of agenda.escenarios){
        const actuaciones = crearFilasActuacionesEscenario(agenda.actuaciones, escenario.id);
        filas.push(
              <section className="tarjeta-js">
                <h2>{escenario.nombre}</h2>
                 <p> {actuaciones.length} actuaciones</p>
                 <ul className="lista-festival">
                    {actuaciones}
                 </ul>
               </section>
        );
    }
    return filas;
}

export function crearFilasActuacionesEscenario(actuaciones, escenario){
    const filas = [];
    for (const actuacion of actuaciones){
        if (actuacion.escenarioId === escenario){
         filas.push(
                     <li className="fila-agenda">
                         <div>
                             <strong>{actuacion.grupo}</strong>
                             <p>{actuacion.fecha + ' · ' + actuacion.hora}</p>
                         </div>
                     </li>
         );
        }

    }
    return filas;
}