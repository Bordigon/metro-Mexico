import { buscadorParadaN, paradasMetro } from "./EstructuraParadasMetro"

export const colorL = (k) => {
    if (k == 0) return '#e7e743'
    else if (k == 1) return 'green'
    else if (k == 2) return 'coral'
    else return 'mediumpurple'
}

export const conexionesMetro = (nodos) => {
    let result = [];
    for (let i = 0; i < nodos.length - 1; i++) {
        if (nodos[i].id[0] == nodos[i + 1].id[0])
            result.push({
                id: i,
                source: nodos[i].id,
                target: nodos[i + 1].id,
                style: { stroke: colorL(nodos[i].id[0]), strokeWidth: '3px' }
            })

    }
    return result;
}

const casos = (conexionesBaseK, paradasRutaI, paradasRutaI1, paradasRutaI2) => {
    if (conexionesBaseK.source == paradasRutaI.id && conexionesBaseK.target == paradasRutaI1.id
        || conexionesBaseK.source == paradasRutaI1.id && conexionesBaseK.target == paradasRutaI.id
    )
        return true;
    else if (paradasRutaI2) {
        if (conexionesBaseK.source == paradasRutaI.id && conexionesBaseK.target == paradasRutaI2.id
            || conexionesBaseK.source == paradasRutaI2.id && conexionesBaseK.target == paradasRutaI.id
        ) return true;
    }
    else return false
}

export const conexionesRuta = (datos) => {
    let paradasRuta = [];
    let conexionesBase = conexionesMetro(paradasMetro());
    let aux;
    let result = [];
    for (let i = 0; i < datos.length; i++) {
        aux = buscadorParadaN(datos[i])
        console.log(aux)
        for (let k = 0; k < aux.length; k++)
            paradasRuta.push(aux[k]);
    }
    console.log(paradasRuta);
    for (let i = 0; i < paradasRuta.length - 1; i++) {
        for (let k = 0; k < conexionesBase.length; k++) {
            if (casos(conexionesBase[k], paradasRuta[i], paradasRuta[i + 1], paradasRuta[i + 2])) {
                aux = {
                    ...conexionesBase[k],
                    style: { stroke: colorL(3), strokeWidth: '5px' }
                }
                result.push(aux);
            }
        }
    }
    console.log("en salida de ConexionesRuta sale esto:")
    console.log(result);
    return result;
}