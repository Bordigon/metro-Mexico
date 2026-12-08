import { useEffect, useState } from "react";
import { buscadorParada } from "../logica/EstructuraParadasMetro";
import { proximosTrenes } from "../logica/server.js";
import { hora } from "./Reloj.jsx";
export default function ({ id, mouseFuera, mouseClick }) {
    let miParada = buscadorParada(id);
    const [trenes, setTrenes] = useState(null);
    useEffect(() => {
        if (!miParada) return;
        let cancelado = false;
        setTrenes(null);
        proximosTrenes(miParada.nombre, hora())
            .then((t) => { if (!cancelado) setTrenes(t); })
            .catch(() => setTrenes([]));
        return () => { cancelado = true; };
    }, [miParada?.nombre]);
    if (!miParada) return null;

    const x = (miParada["position"]["x"]) - 90;
    const y = (miParada["position"]["y"]) - 90;
    return (
        <div
            onMouseOut={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    mouseFuera();
                }
            }}
            onClick={() => mouseClick(id)}
            className="card hover-lift"
            style={{
                top: y,
                left: x,
                position: 'absolute',
                pointerEvents: 'all',
                width: '18rem',
                zindex: 1000,
                '--bs-hover-lift-transform': 'translateY(-.5rem)',
                '--bs-hover-lift-transition-duration': '.5s'
            }}>
            <div className="card-body">
                <img className="card-img" alt="..." src={`${import.meta.env.BASE_URL}imgParadas/${id}.jpg`} />
                <h5 className="mt-2 mb-0">{miParada["nombre"]}, {id}</h5>
                <p className="card-text fg-2"></p>
                <small className="fg-3">horarios programados</small>
                {trenes === null
                    ? <p className="mb-0"><small>Cargando...</small></p>
                    : trenes.map((t) => (
                        <p key={`${t.linea}-${t.sentido}`} className="mb-0">
                            <small><strong>L{t.linea} → {t.sentido.replace(/-/g, " ")}:</strong> {t.horas.join(" · ")}</small>
                        </p>
                    ))}
            </div>
        </div>
    );
}