import ReactDOM from 'react-dom/client'
import { ReactFlow, Background, Controls, Panel, ViewportPortal } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Navbar from './components/Navbar.jsx';
import { paradasMetro } from './components/EstructuraParadasMetro.jsx';
import { conexionesMetro } from './components/ConexionesParadasMetro.jsx';
import { MAP_X, MAP_Y, MAP_W, MAP_H } from './components/Mapa.jsx'
import Mapa from './components/Mapa.jsx';
import { DateTime } from 'luxon';
import { useEffect, useState } from 'react';

const Main = () => {
    const nodes = paradasMetro();
    const edges = conexionesMetro();
    const [hora, setHora] = useState(DateTime.now().setZone("America/Mexico_City").toFormat("HH:mm:ss"));

    useEffect(() => {
        const interval = setInterval(() => {
            setHora(
                DateTime.now().setZone("America/Mexico_City").toFormat("HH:mm:ss")
            )
        }, 500);

        return () => clearInterval(interval)
    }, []);

    return (
        <div style={{ height: '100vh', width: '100vw' }}>
            <Panel position="top-right">      <button
                className="btn-subtle theme-accent"
                type="button"
                data-bs-toggle="drawer"
                data-bs-target="#drawerScrolling"
                aria-controls="drawerScrolling"
            >
                {hora}
            </button></Panel>
            <Panel style={{ top: '45vh', left: '10px' }}><Navbar /></Panel>
            <div style={{ height: '100vh', width: '100vw' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    defaultViewport={{ x: 0, y: 0, zoom: 0.46 }}
                    minZoom={0.425}
                    translateExtent={[
                        [MAP_X, MAP_Y],
                        [MAP_X + MAP_W, MAP_Y + MAP_H],
                    ]}

                >
                    <ViewportPortal>
                        <Mapa />
                    </ViewportPortal>
                    <Controls orientation='horizontal' />
                    <Background />
                </ReactFlow>
            </div>
        </div>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(<Main />)