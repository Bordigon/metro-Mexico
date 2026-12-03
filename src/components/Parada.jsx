import { paradasMetro } from "./EstructuraParadasMetro";
import { img } from "./prueba";
//import img from "../assets/01.png"

export default function ({ id, mouseFuera, mouseClick }) {
    let miParada;
    for (let i = 0; i < paradasMetro().length; i++) {
        if (paradasMetro()[i].id === id) {
            miParada = paradasMetro()[i];
            break;
        }
    }
    if (!miParada) return null;
    const x = (miParada["position"]["x"]) - 90;
    const y = (miParada["position"]["y"]) - 90;
    return (
        <div
            onMouseOut={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    mouseFuera()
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
            </div>
        </div>
    );
}