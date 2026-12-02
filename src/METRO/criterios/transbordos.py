from datos.conexiones import conexiones

# Coste de realizar un transbordo, 
def costeTransbordo(lineaActual,linea):
    if lineaActual!=None and lineaActual!=linea:
        return 1
    else:
      return 0

# h del numero de transbordos, sera 1 si la linea de llegada no es la misma de la de la estacion actual
# en otro caso, el numero ESTIMADO de transbordos minimos obviamente sera 0
def hTransbordos(lineaActual,destino):
    if lineaActual==None:
        return 0

    for recorrido,linea in conexiones[destino].values():
        if lineaActual==linea:
            return 0

    return 1