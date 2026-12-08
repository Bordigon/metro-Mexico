from datos.conexiones import conexiones
from datos.estaciones import transbordos
from criterios.transbordos import costeTransbordo,hTransbordos
from criterios.distancia import hDistancia
from criterios.tiempo import hTiempo,velocidades,retardo,pasarASeg,pasarAReloj

# Funcionamiento:
# Hay dos fases. La primera mira cual es la ruta y la segunda construye la ruta y te la devuelve en una lista del
# origen al destino.
#
# PRIMERA FASE:
#
# Tienes la variable visitados que contiene todas las estaciones ya visitadas junto con su linea de llegada,
# al inicio solo tiene el origen con linea None.
# Luego tienes dos listas, una para las estaciones que podrían ser seleccionadas (enEspera) y la otra contiene pares,
# que son las estaciones ya elegidas como candidatas (caminos). De esta última se saca la lista final.
#
# Básicamente, lo que hace es mirar si la estación en la que se está es distinta a la deseada, luego mira todas las 
# estaciones accesibles desde la actual .
#
# Después, revisa que la estación no haya sido ya revisada por la misma linea, si es así, usa la g que hubiese,
# es decir, tiempo o distancia que lleva llegar de la estación origen a la actual.
#
# Posteriormente, con el criterio deseado se calcula la f mediante la funcion g() y la heuristica,
# que lo que hace es sumar a la g acumulada, el tiempo o distancia a la estación vecina a la actual y si hubiese un
# transbordo también lo suma.
#
# A continuación, guarda la f en la lista llamada enEspera. Esto para finalmente evaluar todas las f de la lista y ver
# cual es la menor. La conexión entre estación actual y vecina con menor f se añade a caminos. Y esto se repite hasta
# llegar a destino, o si no se pudiese acceder devolvería None.
#
# SEGUNDA FASE:
#
# Lo que se hace es buscar en los pares de elementos de la lista caminos, que el segundo elemento coincida con el estado
# actual. Y luego, se añade a la lista la estación del primer elemento del par elegido. Esto se hace hasta llegar
# a la estación de origen con linea None.

def aestrella(origen, destino, criterio, horaReloj):

    #En el caso de querer minimizar tiempo, usamos el horario actual, pasando a segundos
    match criterio:
        case 'tiempo':
            horaActual=pasarASeg(horaReloj)
        case 'distancia':
            horaActual=0
        case 'transbordos':
            horaActual=pasarASeg(horaReloj)

    estacionActual=origen # estacion examinada en cada iteracion
    lineaActual=None # linea por la que hemos llegado a la estacion actual

    if criterio=='transbordos': # diccionario que guarda las estaciones visitadas con su linea y su g
        visitados={(origen,None):(0,0)}
    else:
        visitados={(origen,None):0}

    anterior={(origen,None):None} # de que estacion venimos en cada estado visitad
    enEspera=[] # lista abierta de a*, guarda las conexiones candidatas que no se han elegido
    caminos=[] # lista que guarda las conexiones que el algoritmo ha seleccionado, no la ruta final

    if criterio=='transbordos': # f total, coste de llegar
        gTot=(0,0)
    else:
        gTot=0

    while estacionActual != destino:
        gAcumulada=visitados[(estacionActual,lineaActual)] # coste desde el origen, como cambia estacionActual con cada iteracion, el coste se suma
        cont=0
        posMin=0
        fmin=-1

        for vecino,(recorrido,linea) in conexiones[estacionActual].items():
            if vecino==anterior[(estacionActual,lineaActual)]: # no se permite dar la vuelta
                continue

            if (vecino,linea) not in visitados: # comprueba que no hemos visitado antes la estacion por esa linea

                gAux=g(vecino,recorrido,linea,estacionActual,gAcumulada,criterio,lineaActual,horaActual)
                
                match criterio:
                    case 'tiempo':
                        f=gAux+hTiempo(vecino,destino)
                    case 'distancia':
                        f=gAux+hDistancia(vecino,destino)
                    case 'transbordos':
                        f=(gAux[0]+hTransbordos(linea,destino), gAux[1]+hTiempo(vecino,destino))

                enEspera.append([[(estacionActual,lineaActual),(vecino,linea)],f,gAux])

        for terna in enEspera:
            if terna[0][1] not in visitados:
                if fmin==-1 or fmin>terna[1]:
                    fmin=terna[1]
                    posMin=cont
            cont=cont+1

        if fmin==-1:
            return None

        caminos.append(enEspera[posMin][0])
        estacionActual,lineaActual=enEspera[posMin][0][1]
        visitados.update({(estacionActual,lineaActual):enEspera[posMin][2]})
        anterior[(estacionActual,lineaActual)]=enEspera[posMin][0][0][0]

        if estacionActual==destino:
            if criterio=='transbordos': #usa ternas, por lo que hay que cambiar la estructura de gTot
                gTot=enEspera[posMin][2]
            else:
                gTot=int(enEspera[posMin][2])

        enEspera.pop(posMin)

    ruta=[destino]
    estacion=(destino,lineaActual)

    while estacion!=(origen,None):
        for parEstacion in caminos:
            if estacion==parEstacion[1]:
                estacion=parEstacion[0]
                break

        ruta.insert(0,estacion[0])

    match criterio:
        case 'tiempo':
            return [ruta,pasarAReloj(gTot,horaActual)]
        case 'distancia':
            return [ruta,gTot]
        case 'transbordos':
            return [ruta,pasarAReloj(int(gTot[1]),horaActual)]


# Función que determina el coste desde la estación inicial hasta la estación vecina.
# @param vecino es la estación que se está evaluando como futura estación a la que ir.
# @param recorrido es la distancia en metros entre la estación actual y la vecina.
# @param linea contiene el número de linea de la conexión entre ambas estaciones.
# @param estacionActual es la estación anterior para llegar a la vecina.
# @param g1 contiene la g() acumulada desde la parada inicial a la actual.
# @param criterio contiene el criterio que queremos minimizar.
# @param lineaActual contiene la linea por la que hemos llegado a la estación actual.
# @param horaActual contiene la hora inicial del recorrido en segundos.

def g(vecino,recorrido,linea,estacionActual,g1,criterio,lineaActual,horaActual):

    match criterio:
        case 'tiempo':
            g=recorrido/velocidades[linea-1]+g1
            
            if lineaActual!=None and lineaActual!=linea:
                tiempoTransbordo=transbordos[estacionActual]['tiempo']
                g=g+tiempoTransbordo+retardo([estacionActual,vecino],horaActual+int(g1)+tiempoTransbordo)
                
            elif lineaActual==None:
                g=g+retardo([estacionActual,vecino],horaActual)

        case 'distancia':
            g=recorrido+g1
            if lineaActual!=None and lineaActual!=linea:
                g=g+transbordos[estacionActual]['distancia']

        case 'transbordos':
            gTransbordos=g1[0]+costeTransbordo(lineaActual,linea)
            gTiempo=gCoste(vecino,recorrido,linea,estacionActual,g1[1],'tiempo',lineaActual,horaActual)
            g=(gTransbordos,gTiempo)

    return g

gCoste = g