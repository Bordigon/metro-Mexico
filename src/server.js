let pyodidePromise

export const initPython = () => {
    if (!pyodidePromise) {
        pyodidePromise = (async () => {
            const pyodide = await window.loadPyodide();

            const base = import.meta.env.BASE_URL;
            const [codigo, datos] = await Promise.all([
                fetch(`${base}calculo.py`).then((r) => r.text()),
                fetch(`${base}datos.json`).then((r) => r.text())
            ]);

            pyodide.FS.writeFile("datos.json", datos);
            pyodide.runPython(codigo);
            return pyodide;
        })();
    }
    return pyodidePromise;
}

export const calcularRuta = async (origen, destino, filtros) => {
    const pyodide = await initPython();
    const fn = pyodide.globals.get("calcularRuta");
    const res = fn(origen, destino, filtros);
    return res?.toJs ? res.toJs({ dict_converter: Object.fromEntries }) : res;
}