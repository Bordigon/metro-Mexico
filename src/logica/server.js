import conexionesPy from "../backend/datos/conexiones.py?raw";
import estacionesPy from "../backend/datos/estaciones.py?raw";
import transbordosPy from "../backend/criterios/transbordos.py?raw";
import distanciaPy from "../backend/criterios/distancia.py?raw";
import tiempoPy from "../backend/criterios/tiempo.py?raw";
import horariosPy from "../backend/criterios/horarios.py?raw";

let pyodidePromise

export const initPython = () => {
    if (!pyodidePromise) {
        pyodidePromise = (async () => {
            const pyodide = await window.loadPyodide();

            const base = import.meta.env.BASE_URL;
            const [codigo, datos] = await Promise.all([
                fetch(`${base}aestrella.py`).then((r) => r.text()),
                fetch(`${base}datos.json`).then((r) => r.text())
            ]);

            pyodide.FS.writeFile("datos.json", datos);
            pyodide.FS.mkdirTree("/modulos/datos");
            pyodide.FS.mkdirTree("/modulos/criterios");
            pyodide.FS.writeFile("/modulos/datos/conexiones.py", conexionesPy);
            pyodide.FS.writeFile("/modulos/datos/estaciones.py", estacionesPy);
            pyodide.FS.writeFile("/modulos/criterios/transbordos.py", transbordosPy);
            pyodide.FS.writeFile("/modulos/criterios/distancia.py", distanciaPy);
            pyodide.FS.writeFile("/modulos/criterios/tiempo.py", tiempoPy);
            pyodide.FS.writeFile("/modulos/criterios/horarios.py", horariosPy);
            pyodide.runPython('import sys; sys.path.append("/modulos")');
            pyodide.runPython(codigo);
            return pyodide;
        })();
    }
    return pyodidePromise;
}

export const calcularRuta = async (origen, destino, criterio, hora) => {
    const pyodide = await initPython();
    const fn = pyodide.globals.get("aestrella");
    const res = fn(origen, destino, criterio, hora);
    const out = res?.toJs ? res.toJs() : res;
    if (!out) throw new Error("No hay ruta");   // aestrella devuelve None si no hay camino

    const [ruta, valor] = out;
    const aMin = (h) => { const [a, b] = h.split(":"); return Number(a) * 60 + Number(b); };

    // con "tiempo" y "transbordos", valor es la hora de llegada "HH:MM"
    const tiempo = criterio === "distancia" ? null : (aMin(valor) - aMin(hora) + 1440) % 1440;
    const distancia = criterio === "distancia" ? (Number(String(valor).slice(0, -1)) / 100).toLocaleString('es-ES', { maximumFractionDigits: 1 }) : null;

    return { ruta, tiempo_estimado: tiempo, transbordos: [], distancia_estimada: distancia };
}
export const proximosTrenes = async (estacion, hora) => {
    const pyodide = await initPython();
    const fn = pyodide.pyimport("criterios.horarios").proximosTrenes;
    return fn(estacion, hora).toJs({ dict_converter: Object.fromEntries });
}