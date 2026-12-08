import { useState, useEffect, useRef } from "react";
import { buscadorParada, colorStepper, lineaDelTramo, paradasMetroSinRepetir, colorL } from "../logica/EstructuraParadasMetro.js";
import { calcularRuta } from "../logica/server.js"
import { hora } from "./Reloj.jsx";
const paradas = paradasMetroSinRepetir();

const Navbar = ({ alCalcularRuta, origen, destino, abrir, alLimpiar, llegoRuta, alVerParada }) => {
  const botonRef = useRef(null);
  const preSeleccion = (unaId) => {
    if (unaId == "")
      return "";
    let result = buscadorParada(unaId)
    if (result)
      result = result.nombre
    return result;
  }

  // lo que el usuario elige en pantalla 
  const [salida, setSalida] = useState(preSeleccion(origen));
  const [llegada, setLlegada] = useState(preSeleccion(destino));

  const [criterio, setCriterio] = useState("tiempo");

  // aqui guardamos el resultado del viaje y los avisos de error
  const [resultado, setResultado] = useState(null);
  const [aviso, setAviso] = useState("");



  // lo que pasa cuando pulsas el boton de Buscar ruta
  const buscarRuta = async () => {
    // comprobamos que no falte ninguna estacion 
    if (salida === "" || llegada === "") {
      setAviso("Elige una estación de salida y otra de llegada.");
      return;
    }
    //ni sean la misma
    if (salida === llegada) {
      setAviso("La estación de salida y la de llegada no pueden ser la misma.");
      return;
    }

    setAviso("");

    try {
      const datos = await calcularRuta(salida, llegada, criterio, hora())
      setResultado(datos);
      llegoRuta(datos.ruta)

      // iluminamos las estaciones de esa ruta
      if (alCalcularRuta) alCalcularRuta(datos.ruta);

    } catch (error) {
      setAviso("No se ha podido conectar con el servidor.");
      console.log(error)//en caso de que haya problemas con conectarse al backend
    }
  };

  useEffect(() => {
    if (origen === "") return;
    setSalida(preSeleccion(origen));
    if (destino !== "") setLlegada(preSeleccion(destino));   // NUEVO
    const panel = document.getElementById("drawerScrolling");
    if (!panel?.open) botonRef.current?.click();
  }, [origen, destino, abrir]);

  const verParada = (nombre) => {
    document.querySelector("#drawerScrolling .btn-close")?.click();
    if (alVerParada) alVerParada(nombre);
  };

  const limpiar = () => {
    setSalida("");
    setLlegada("");
    setCriterio("tiempo");
    setResultado(null);
    setAviso("");
    if (alCalcularRuta) alCalcularRuta([]);
    if (alLimpiar) alLimpiar();
  };



  // lo que se dibuja en pantalla
  return (
    <div>
      {/* boton que abre el panel lateral */}
      <button
        ref={botonRef}
        className="btn-solid theme-primary"
        type="button"
        data-bs-toggle="drawer"
        data-bs-target="#drawerScrolling"
        aria-controls="drawerScrolling"
      >
        Calcular ruta
      </button>

      {/* panel lateral que sale por la izquierda */}
      <dialog
        className="drawer drawer-start"
        data-bs-scroll="true"
        data-bs-backdrop="false"
        id="drawerScrolling"
        aria-labelledby="drawerScrollingLabel"
      >

        {/* cabecera del panel con el titulo y la X para cerrar el panel */}
        <div className="drawer-header">
          <h5 className="drawer-title" id="drawerScrollingLabel">Opciones de viaje</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="drawer"
            aria-label="Close"
          ></button>
        </div>


        {/* cuerpo del panel */}
        <div className="drawer-body">

          {/* desplegable de salida */}
          <div className="mb-2">
            <label className="form-label fw-bold">Desde (Salida)</label>
            <select
              className="form-select"
              value={salida}
              onChange={(e) => setSalida(e.target.value)}
            >
              <option value="">{salida != "" ? salida : "Elige estación de salida..."}</option>
              {paradas.map((p) => (
                <option key={p.nombre} value={p.nombre}>{p.nombre}</option>
              ))}
            </select>
          </div>


          {/* desplegable de llegada */}
          <div className="mb-3">
            <label className="form-label fw-bold">Hasta (Llegada)</label>
            <select
              className="form-select"
              value={llegada}
              onChange={(e) => setLlegada(e.target.value)}
            >
              <option value="">Elige estación de llegada...</option>
              {paradas.map((p) => (
                <option key={p.nombre} value={p.nombre}>{p.nombre}</option>
              ))}
            </select>
          </div>


          {/* cajita con los 3 criterios (solo se puede elegir uno) */}
          <div className="p-2 mb-3 bg-light border rounded">

            <strong className="d-block mb-1">Optimizar por:</strong>

            <label className="d-block">
              <input type="radio" name="criterio" checked={criterio === "tiempo"} onChange={() => setCriterio("tiempo")} /> Menor tiempo
            </label>

            <label className="d-block">
              <input type="radio" name="criterio" checked={criterio === "distancia"} onChange={() => setCriterio("distancia")} /> Menor distancia
            </label>

            <label className="d-block">
              <input type="radio" name="criterio" checked={criterio === "transbordos"} onChange={() => setCriterio("transbordos")} /> Menos transbordos
            </label>
          </div>


          {/* cartel rojo si falta elegir algo o falla la conexion */}

          {aviso !== "" && (
            <div className="alert alert-danger py-1 px-2 mb-2">{aviso}</div>
          )}


          {/* botones de buscar y limpiar */}
          <div className="d-flex gap-2">
            <button type="button" className="btn-solid theme-primary flex-grow-1" onClick={buscarRuta}>
              Buscar ruta
            </button>

            <button type="button" className="btn btn-outline-secondary" onClick={limpiar}>
              Limpiar
            </button>
          </div>


          {/* resumen del viaje, te dice el tiempo estimado, el número de las paradas y el número de trasbordos */}
          {resultado !== null && (
            <div className="mt-3 pt-3 border-top">

              {resultado.tiempo_estimado ?
                <p className="mb-1"><strong>Tiempo estimado:</strong> {resultado.tiempo_estimado} min</p> :
                <p className="mb-1"><strong>Distancia estimada:</strong> {resultado.distancia_estimada} km</p>}
              <p className="mb-1"><strong>Número de paradas:</strong> {resultado.ruta.length}</p>
              <strong>Paradas que hay que coger:</strong>
              <ol className="ps-3 mt-1 stepper" style={{ color: 'blue', maxHeight: "170px", overflowY: "auto" }}>
                {resultado.ruta.map((parada, i) => {

                  // quitamos los guiones del nombre y lo ponemos en mayusculas
                  let nombreBonito = parada.replace(/-/g, " ").toUpperCase();
                  const linea = lineaDelTramo(resultado.ruta, i)
                  return (<li style={{ border: 'none' }} className={`stepper-item active px-3 py-2 m-3 bg-light border ${colorStepper(linea)}`} key={i} >
                    <button className="btn " style={{ backgroundColor: colorL(linea), width: 'fit-content' }} onClick={() => verParada(parada)}>{nombreBonito}</button>
                  </li>);
                })}
              </ol>
            </div>
          )}

        </div>
      </dialog>
    </div>
  );
};

export default Navbar;