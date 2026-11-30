import json
from pyodide.http import open_url

DATOS = json.load(open_url("datos.json"))

def calcularRuta(origen, destino, filtros):
    tiempo: int = 0
    if filtros[0]: tiempo = 10
    if filtros[1]: tiempo = 11
    if filtros[2]: tiempo = 12
    if filtros[3]: tiempo = 13

    return{
        "tiempo_estimado": tiempo,
        "ruta":["anahuac", "universidad", "niños-heroes", "regina"],
        "transbordos": "ninguno"
    }