import * as elementosUi from '../utils/elementosUi.jsx';


export default function Escenarios({agenda}){

    const escenarios = elementosUi.crearFilasEscenarios(agenda);
    return(
        <section>

          <h1>Programación por escenarios</h1>

          <div class="rejilla-js">
              {escenarios}
          </div>

        </section>
    );


}