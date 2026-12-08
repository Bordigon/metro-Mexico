# Metro Monterrey — Planificador de rutas

Aplicación web interactiva del **Metro de Monterrey** (3 líneas, 38 estaciones). Muestra el mapa de la red, permite calcular la mejor ruta entre dos estaciones con un algoritmo **A\*** y consultar los horarios del próximo tren en cada parada.

Todo se ejecuta en el navegador: el algoritmo está escrito en **Python** y corre dentro de la página gracias a [Pyodide](https://pyodide.org). No hay servidor propio.

---

## Características

- **Mapa interactivo** con las líneas 1, 2 y 3 sobre un fondo de Monterrey en escala de grises (zoom y desplazamiento limitados al área del mapa).
- **Cálculo de rutas con A\*** y tres criterios a elegir:
  - **Menor tiempo**: tiene en cuenta velocidad de cada línea, tiempo de transbordo y espera del siguiente tren según la hora actual.
  - **Menor distancia**: metros recorridos, con penalización de distancia en los transbordos.
  - **Menos transbordos**: minimiza cambios de línea y usa el tiempo para desempatar.
- **Tarjeta de parada** al pasar el ratón sobre una estación: foto, nombre y horarios de los próximos trenes por línea y sentido.
- **Selección por clic**: al hacer clic en estaciones del mapa se rellenan origen y destino en el panel *Calcular ruta*.
- **Ruta resaltada** en el mapa (nodos morados) y listado paso a paso con el color de cada línea.
- **Reloj** en pantalla con la hora de Ciudad de México (`America/Mexico_City`), que es la que se usa en los cálculos.

---

## Tecnologías

| Parte | Tecnología |
|---|---|
| Interfaz | React 18 + Vite 4 |
| Mapa / grafo visual | [`@xyflow/react`](https://reactflow.dev) (React Flow) |
| Hora | Luxon |
| Estilos | Bootstrap 6 (alpha) vía CDN, Font Awesome |
| Algoritmo | Python 3 ejecutado en el navegador con Pyodide 0.26.4 (CDN) |
| Despliegue | GitHub Pages con GitHub Actions |

---

## Estructura del proyecto

```
.
├── index.html                  # Carga Pyodide, Bootstrap y main.jsx
├── vite.config.js              # base: '/metro-Mexico/', puerto 3004
├── public/
│   ├── aestrella.py            # Algoritmo A* (se carga en Pyodide)
│   ├── datos.json              # Datos de ejemplo
│   └── imgParadas/             # Una foto por parada (<id>.jpg)
└── src/
    ├── main.jsx                # Componente principal: mapa, estado y paneles
    ├── components/
    │   ├── Navbar.jsx          # Panel lateral "Calcular ruta"
    │   ├── Parada.jsx          # Tarjeta flotante de cada parada
    │   ├── Mapa.jsx            # Imagen de fondo del mapa
    │   └── Reloj.jsx           # Reloj y función hora()
    ├── LineasM/                # Estaciones de cada línea (Linea1/2/3.js)
    ├── logica/
    │   ├── EstructuraParadasMetro.js   # Construye los nodos del mapa
    │   ├── ConexionesParadasMetro.js   # Construye las aristas del mapa
    │   └── server.js                   # Puente JavaScript <-> Python (Pyodide)
    ├── backend/                # Código Python
    │   ├── datos/
    │   │   ├── estaciones.py   # Coordenadas y costes de transbordo
    │   │   └── conexiones.py   # Grafo: vecinos, distancia (m) y línea
    │   └── criterios/
    │       ├── distancia.py    # Heurística de distancia (Haversine)
    │       ├── tiempo.py       # Velocidades, frecuencias y espera de trenes
    │       ├── transbordos.py  # Coste y heurística de transbordos
    │       └── horarios.py     # Próximos trenes de una estación
    └── assets/
        └── mapa_monterrey.py   # Script para generar la imagen de fondo
```

> Los archivos `requirements.txt`, `Procfile`, `render.yaml`, `Dockerfile.render` y `.devcontainer/` provienen de la plantilla original (React + Flask de 4Geeks) y **no se usan** en esta aplicación.

---

## Cómo funciona

### Flujo general

1. `main.jsx` construye los nodos (estaciones) y las aristas del mapa a partir de `LineasM/`.
2. Al pulsar **Buscar ruta**, `Navbar.jsx` llama a `calcularRuta()` de `logica/server.js`.
3. `server.js` inicializa Pyodide (solo la primera vez), copia a su sistema de archivos los módulos de `src/backend/` y `public/aestrella.py`, y ejecuta la función `aestrella` de Python.
4. El resultado (lista de estaciones y hora de llegada o distancia) vuelve a JavaScript, se convierte con `toJs()` y se pinta en el mapa y en el panel.

### Algoritmo A\*

- El estado de búsqueda es el par **(estación, línea de llegada)**, para poder penalizar los transbordos correctamente.
- **g(n)** es el coste acumulado desde el origen según el criterio; **h(n)** es una estimación al destino:
  - *Distancia*: distancia en línea recta (Haversine) entre estaciones.
  - *Tiempo*: esa distancia dividida entre la velocidad máxima de las líneas.
  - *Transbordos*: 0 o 1 según si la línea actual llega ya al destino, con el tiempo como desempate.
- Parámetros del modelo (provisionales, definidos en `tiempo.py` y `estaciones.py`):

| Línea | Velocidad media |
|---|---|
| Línea 1 | 28,2 km/h |
| Línea 2 | 35,3 km/h |
| Línea 3 | 31,6 km/h |

| Estación de transbordo | Distancia extra | Tiempo extra |
|---|---|---|
| Cuauhtémoc (L1 ↔ L2) | 150 m | 600 s |
| Félix U. Gómez (L1 ↔ L3) | 100 m | 300 s |
| General Ignacio Zaragoza (L2 ↔ L3) | 0 m | 120 s |

### Horarios y frecuencias

Los trenes salen de cada terminal en franjas con una frecuencia fija (`horaSalida()` en `tiempo.py`). La espera en una estación se calcula con `retardo()`: hora de salida de la terminal + tiempo de viaje hasta la estación, módulo la frecuencia.

| Franja | Líneas 1 y 2 | Línea 3 |
|---|---|---|
| 05:00 – 06:00 | cada 10 min | cada 15 min |
| 06:00 – 09:30 | cada 5 min | cada 15 min |
| 09:30 – 10:00 | cada 10 min | cada 15 min |
| 10:00 – 14:30 | cada 15 min | cada 15 min |
| 14:30 – 17:00 | cada 10 min | cada 15 min |
| 17:00 – 21:00 | cada 5 min | cada 15 min |
| 21:00 – 22:30 | cada 10 min | cada 15 min |
| 22:30 – 23:00 | cada 15 min | cada 15 min |
| 23:00 – 23:30 | cada 15 min | cada 10 min |
| 23:30 – 00:00 | cada 15 min | cerrada |
| 00:00 – 05:00 | cerrado | cerrado |

Estos valores son los que usa el código actual; conviene contrastarlos con los horarios oficiales del metro.

### Próximos trenes de una parada

`backend/criterios/horarios.py` expone `proximosTrenes(estacion, hora, cantidad=3)`, que devuelve, por cada línea y sentido, las próximas horas de paso:

```python
[
  {"linea": 1, "sentido": "talleres",   "horas": ["10:15", "10:30", "10:45"]},
  {"linea": 1, "sentido": "exposicion", "horas": ["10:09", "10:24", "10:39"]},
  ...
]
```

Se llama desde `Parada.jsx` mediante `proximosTrenes()` en `server.js`.

---

## Instalación y uso

### Requisitos

- Node.js **20** o superior
- Conexión a internet (Pyodide, Bootstrap y Font Awesome se cargan desde CDN)

### Desarrollo

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:3004/metro-Mexico/`.

### Compilar

```bash
npm run build      # genera la carpeta dist/
npm run preview    # sirve la versión compilada
```

### Despliegue

El workflow `.github/workflows/deploy.yml` compila el proyecto y lo publica en **GitHub Pages** en cada `push` a las ramas configuradas (`master`, `develop`, etc.). Si cambias el nombre del repositorio, actualiza `base` en `vite.config.js`.

---

## Añadir o modificar estaciones

Los nombres de las estaciones **deben coincidir** entre el frontend y el backend (por ejemplo `niños-heroes`).

1. **Frontend**: añade la estación en `src/LineasM/LineaN.js` (nombre, coordenadas y etiqueta) y una foto en `public/imgParadas/<id>.jpg`, donde `<id>` es el número de línea (empezando en 0) seguido de la posición en la línea.
2. **Backend**: añade la estación en `src/backend/datos/estaciones.py` (coordenadas) y sus vecinos en `src/backend/datos/conexiones.py` (distancia en metros y línea), en ambos sentidos.
3. Si es un transbordo, añádela también al diccionario `transbordos` de `estaciones.py`.
4. Actualiza la lista de estaciones por línea dentro de `retardo()` en `tiempo.py`.

---

## Limitaciones conocidas

- El campo `transbordos` del resultado de `calcularRuta()` se devuelve vacío: aún no se calcula ni se muestra el detalle de cambios de línea.
- Las velocidades y frecuencias son provisionales.
- El modelo considera el metro cerrado de 00:00 a 05:00, por lo que los trenes tras medianoche aparecen a las 05:00.
- En las estaciones terminales solo se muestra el sentido de salida.
- La primera consulta tarda unos segundos porque hay que descargar e inicializar Pyodide.

---

## Créditos

Proyecto basado en la plantilla [React + Flask de 4Geeks Academy](https://4geeks.com/docs/start/react-flask-template). El mapa de fondo se genera con OSMnx a partir de datos de OpenStreetMap.