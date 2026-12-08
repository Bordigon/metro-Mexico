from datos.conexiones import conexiones
from criterios.tiempo import retardo, pasarASeg

# Estacion terminal a la que se llega yendo desde `estacion` hacia `vecino` sin salir de `linea`
def terminal(estacion, vecino, linea):
    anterior, actual = estacion, vecino
    while True:
        siguientes = [v for v, (d, l) in conexiones[actual].items() if l == linea and v != anterior]
        if not siguientes:
            return actual
        anterior, actual = actual, siguientes[0]

def aReloj(seg):
    seg = int(seg) % 86400
    return f"{seg // 3600:02d}:{(seg % 3600) // 60:02d}"

# Proximos `cantidad` trenes de cada linea y sentido que pasan por `estacion`
# Devuelve: [{"linea": 1, "sentido": "exposicion", "horas": ["10:05", "10:20", "10:35"]}, ...]
def proximosTrenes(estacion, horaReloj, cantidad=3):
    inicio = pasarASeg(horaReloj)
    resultado = []
    for vecino, (distancia, linea) in conexiones[estacion].items():
        horas = []
        t = inicio
        for _ in range(cantidad):
            t = t + int(retardo([estacion, vecino], t))
            horas.append(aReloj(t))
            t = t + 1
        resultado.append({"linea": linea, "sentido": terminal(estacion, vecino, linea), "horas": horas})
    return resultado