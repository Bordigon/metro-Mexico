import { Panel } from '@xyflow/react';
import { DateTime } from 'luxon';
import { useEffect, useState } from 'react';

export default function () {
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
        <Panel
            position="top-right"
            className="btn-subtle theme-accent">
            {hora}
        </Panel>
    )
}