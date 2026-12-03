from math import radians, sin, cos, asin, sqrt
from datos.estaciones import estaciones

RADIO_TIERRA = 6371000

# Calcula la distancia en línea recta sobre la superficie de una esfera, en este caso la terrestre (RADIO_TIERRA)
# entre la estación actual y la estación de destino mediante Haversine.
# Al manipular coordenadas angulares, es una mejor opcion que pitagoras.
# Recibe los nombres de ambas estaciones y utiliza sus coordenadas
# geográficas (latitud y longitud).
# Devuelve la distancia estimada en metros, que A* utilizará como h(n).

def hDistancia(actual, destino):

    latitudEstacion1, longitudEstacion1 = map(radians, estaciones[actual])# Devuelve latitud y longitud, que se colocan directamente en las variables
    latitudEstacion2, longitudEstacion2 = map(radians, estaciones[destino])

    delta_lat = latitudEstacion2 - latitudEstacion1
    delta_lon = longitudEstacion2 - longitudEstacion1

    a = (
        sin(delta_lat / 2)**2
        + cos(latitudEstacion1) * cos(latitudEstacion2) * sin(delta_lon / 2)**2
    )

    return 2 * RADIO_TIERRA * asin(sqrt(a))