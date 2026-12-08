import { Linea1 } from "../LineasM/Linea1";
import { Linea2 } from "../LineasM/Linea2";
import { Linea3 } from "../LineasM/Linea3";
const origen = { x: 25.759710090075117, y: -100.36921058426005 }

const positionXY = (i, result) => {
    const y = (origen.x - result[i].coords.x) * 13000;
    const x = -(origen.y - result[i].coords.y) * 17000;
    return { x: x, y: y };
}

export const colorL = (k) => {
    if (k == 0) return '#eaea89'
    else if (k == 1) return 'lightgreen'
    else return 'lightcoral'
}

export const colorStepper = (k) => {
    if (k == 0) return ("theme-warning")
    else if (k == 1) return "theme-success"
    else return "theme-danger"
}

// linea (0, 1 o 2) que se usa en la parada i de la ruta: la del tramo que sale de ella
// (en la ultima parada, la del tramo por el que se llega)
export const lineaDelTramo = (ruta, i) => {
    const a = i < ruta.length - 1 ? i : i - 1;
    const lineasSiguiente = lineaDeParada(ruta[a + 1]);
    return lineaDeParada(ruta[a]).find((l) => lineasSiguiente.includes(l));
}

export const lineaDeParada = (nombre) => {
    let paradas = [Linea1, Linea2, Linea3];
    let result = [];
    let aux;
    for (let k = 0; k < paradas.length; k++) {
        aux = paradas[k];
        for (let i = 0; i < aux.length; i++) {
            if (aux[i].nombre == nombre)
                result.push(k)
        }
    }
    return result;
}

export const paradasMetro = () => {
    let paradas = [Linea1, Linea2, Linea3];

    for (let k = 0; k < paradas.length; k++) {
        let result = paradas[k];
        for (let i = 0; i < result.length; i++) {
            result[i].position = positionXY(i, result);
            result[i].width = 'min-content';
            result[i].id = `${k}` + `${i}`;
            let compartida = false;
            let lineaCompartida = -1;
            for (let l = 0; l < paradas.length; l++) {
                if (l == k) {
                    continue;
                }
                for (let j = 0; j < paradas[l].length; j++) {
                    if (paradas[l][j].nombre == result[i].nombre) {
                        compartida = true;
                        lineaCompartida = l;
                    }
                }
            }

            if (compartida) {
                result[i].style = { background: `linear-gradient(to right, ${colorL(k)} 50%, ${colorL(lineaCompartida)} 50%)`, fontSize: '0.8em' };
            } else {
                result[i].style = { backgroundColor: colorL(k), fontSize: '0.8em' };
            }

            result[i].draggable = false;
        }
    }
    return [...paradas[0], ...paradas[1], ...paradas[2]];
}

export const paradasMetroSinRepetir = () => {
    let result = [];
    let nombresVistos = [];
    for (let i = 0; i < paradasMetro().length; i++) {
        if (!nombresVistos.includes(paradasMetro()[i].nombre)) {
            nombresVistos.push(paradasMetro()[i].nombre);
            result.push(paradasMetro()[i]);
        }
    }
    return result;
}

export const buscadorParada = (id) => {
    let result = null
    for (let i = 0; i < paradasMetro().length; i++) {
        if (paradasMetro()[i].id == id)
            result = paradasMetro()[i];
    }
    return result;
}

export const buscadorParadaN = (n) => {
    let result = [];
    for (let i = 0; i < paradasMetro().length; i++) {
        if (paradasMetro()[i].nombre == n)
            result.push(paradasMetro()[i]);
    }
    return result;
}

export const paradasRuta = (datos, opcion) => {
    let result = [];
    let aux;
    let paradaAux = {};
    for (let i = 0; i < datos.length; i++) {
        paradaAux = buscadorParadaN(datos[i])[0];
        aux = paradaAux.id
        if (opcion) {
            paradaAux = {
                ...paradaAux,
                id: `${3}` + `${aux}`,
                style: { backgroundColor: 'mediumorchid', fontSize: '0.8em' }
            };
        }
        result.push(paradaAux);
    }
    return result;
}