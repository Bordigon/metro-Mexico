import ReactDOM from 'react-dom/client'
import { ReactFlow, Background, Controls, Panel, ViewportPortal } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Navbar from './components/Navbar.jsx';
import { paradasMetro, paradasRuta } from './components/EstructuraParadasMetro.jsx';
import { conexionesMetro, conexionesRuta } from './components/ConexionesParadasMetro.jsx';
import { MAP_X, MAP_Y, MAP_W, MAP_H } from './components/Mapa.jsx'
import Mapa from './components/Mapa.jsx';
import { useEffect, useState } from 'react';
import Parada from './components/Parada.jsx';
import Reloj from './components/Reloj.jsx';

const Main = () => {
    const [nodes, setNodes] = useState(paradasMetro());
    const [edges, setEdges] = useState(conexionesMetro(paradasMetro()));
    const [id, setId] = useState(null);
    const [origen, setOrigen] = useState("");
    const [destino, setDestino] = useState("");
    const [abrir, setAbrir] = useState(0);
    const handleClick = (id) => {
        if (!origen)
            setOrigen(id);
        else
            setDestino(id);
        setAbrir(a => a + 1);
    }

    const handleRuta = (datos) => {
        setNodes([...paradasMetro(), ...paradasRuta(datos, true)]);
        setEdges([...conexionesMetro(paradasMetro()), ...conexionesRuta(datos)]);
    }

    useEffect(() => { }, [id, nodes, edges])
    return (
        <div style={{ height: '100vh', width: '100vw' }}>
            <Reloj />
            <Panel style={{ top: '82vh', left: '0px' }}>
                <Navbar
                    origen={origen}
                    destino={destino}
                    abrir={abrir}
                    alLimpiar={() => {
                        setOrigen("");
                        setDestino("");
                        setNodes(paradasMetro());
                        setEdges(conexionesMetro(paradasMetro()))
                    }}
                    llegoRuta={handleRuta}
                />
            </Panel>
            <div style={{ height: '100vh', width: '100vw' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodeMouseEnter={(_, node) => setId(node.id)}
                    defaultViewport={{ x: 0, y: 0, zoom: 0.46 }}
                    minZoom={0.425}
                    translateExtent={[
                        [MAP_X, MAP_Y],
                        [MAP_X + MAP_W, MAP_Y + MAP_H],
                    ]}

                >
                    <ViewportPortal>
                        {id ? <Parada
                            id={id}
                            mouseFuera={() => setId(null)}
                            mouseClick={handleClick} />
                            : null}
                        <Mapa />
                    </ViewportPortal>
                    <Controls orientation='horizontal' />
                    <Background />
                </ReactFlow>
            </div>
        </div >
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(<Main />)