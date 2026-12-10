import * as React from 'react';
import * as elementosUi from '../utils/elementosUi.jsx';

export default function DetalleGrupo({ grupo, agenda}) {
  const [mostrarIntegrantes, setMostrarIntegrantes] = React.useState(false);

  function mostrarOcultarIntegrantes() {
    setMostrarIntegrantes(!mostrarIntegrantes);
  }

  if (grupo === null) {
    return (
      <section>
        <h1>Grupo no encontrado</h1>
        <a className="enlace-festival" href="/cartel">Volver al cartel</a>
      </section>
    );
  }

  const filas = elementosUi.crearFilasIntegrantes(grupo.integrantes);
  const actuaciones = elementosUi.crearFilasActuacionesGrupos(agenda.actuaciones, grupo.id);

  return (
    <section>
      <h1>{grupo.nombre}</h1>
      <div className="tarjeta-js ficha-grupo">
        <img
          className="imagen-grupo"
          src={'data:image/jpeg;base64,' + grupo.imagenBase64}
          alt={'Imagen de ' + grupo.nombre}
        />
        <p className="introduccion">{grupo.descripcion}</p>
        <div className="controles-js">
          <button type="button" onClick={mostrarOcultarIntegrantes}>
            {mostrarIntegrantes ? 'Ocultar integrantes' : 'Ver integrantes'}
          </button>
          <ul className="lista-festival" hidden={!mostrarIntegrantes}>
            {filas}
          </ul>
        </div>
        {!mostrarIntegrantes && (
          <section className="tarjeta-js">
            <h2>Actuaciones del grupo</h2>
            <ul className="lista-festival">
              {actuaciones}
            </ul>
          </section>
        )}
      </div>
      <a className="enlace-festival" href="/cartel">Volver al cartel</a>
    </section>
  );
}