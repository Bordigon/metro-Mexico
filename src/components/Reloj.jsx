import { Panel } from '@xyflow/react';
import { DateTime } from 'luxon';
import { useEffect, useState } from 'react';

export const hora = (op) => {
    if (op == 0)
        return DateTime.now().setZone("America/Mexico_City").toFormat("HH:mm:ss")
    else
        return DateTime.now().setZone("America/Mexico_City").toFormat("HH:mm")
}

export default function () {
    const [hora2, setHora2] = useState(hora(0));
    useEffect(() => {
        const interval = setInterval(() => {
            setHora2(
                hora(0)
            )
        }, 500);

        return () => clearInterval(interval)
    }, []);
    return (
        <Panel
            position="top-right"
            className="btn-subtle theme-accent">
            {hora2}
        </Panel>
    )
}