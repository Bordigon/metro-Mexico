from criterios.distancia import hDistancia
from datos.conexiones import conexiones

# Velocidades medias provisionales de las líneas (km/h), cada indice corresponde a una linea:
# Linea 1: indice 0 -> Velocidades calculadas por el tramo entero de recorrido entre el tiempo medio total
# Linea 2: indice 1
# Linea 3: indice 2
velocidades = [28.2/3.6, 35.3/3.6, 31.6/3.6]

# Calcula el tiempo de recorrer un tramo en segundos,
# Importante para pasar distancias de conexiones.py a tiempos para el criterio de tiempo en g(x)
# DIVIDO ENTRE 3.6 PARA PASAR DE KM/H A M/S YA QUE MODELIZAMOS EN SEGUNDOS
def coste(distancia, linea):
    velocidad = velocidades[linea - 1]  # Linea - 1 porque en el array empezamos desde 0
    return distancia / velocidad

# Hace el tiempo mas corto de todos los nodos al nodo destino (distancia entre vel max de las 3 lineas)
def hTiempo(actual, destino):
    velocidad_maxima = 35.3 / 3.6
    return hDistancia(actual, destino) / velocidad_maxima
    
def retardo(estaConex,horaActual):
    
    l=[['talleres','san-bernabe','unnombread-modelo','aztlan','penitenciaria','alfonso-reyes','mitras','simon-bolivar','hospital','edison','central','cuauhtemoc','del-golfo','felix-u.gomez','arena-monterrey','y-griega','eloy-cavazos','lerdo-de-tejeda','exposicion'],
    ['sendero','santiago-tapia','san-nicolas','anahuac','universidad','niños-heroes','regina','general-anaya','cuauhtemoc','alameda','fundadores','padre-mier','general-ignacio-zaragoza'],
    ['hospital-metropolitano','los-angeles','ruiz-cortines','moderna','metalurgicos','felix-u.gomez','colonia-obrera','santa-lucia','general-ignacio-zaragoza']]

    linea=1
    cont=0
    index=-1
    signo=0
    encontrado=False

    while not(encontrado) and (linea-1)<len(l):
        cont=0
        while not(encontrado) and cont<len(l[linea-1]):
            if estaConex[0]==l[linea-1][cont]:

                if cont>0 and l[linea-1][cont-1]==estaConex[1]:
                    index=len(l[linea-1])-1
                    signo=-1
                    encontrado=True

                elif cont<(len(l[linea-1])-1) and l[linea-1][cont+1]==estaConex[1]:
                    index=0
                    signo=1
                    encontrado=True

            cont=cont+1

        if not(encontrado):
            linea=linea+1

    if index==-1:
        print('[ERROR]: la conexión no existe')
        return 0

    estacion=l[linea-1][index]
    g=0

    while estacion != estaConex[0]:
        siguiente=l[linea-1][index+signo]
        distancia=conexiones[estacion][siguiente][0]
        g=g+coste(distancia,linea)
        index=index+signo
        estacion=l[linea-1][index]

    horaActual=horaActual%86400
    hSalidaYFrec=horaSalida(horaActual,linea)

    # Si el metro esta cerrado, calculamos la espera hasta el PRIMER tren
    if horaActual<18000:
        return 18000+g-horaActual

    # La linea 3 cierra antes que las otras dos
    if linea==3 and horaActual>84600:
        return 104400+g-horaActual

    # Si el metro esta abierto, calculamos la espera hasta el siguiente tren
    return (hSalidaYFrec[0]+g-horaActual)%hSalidaYFrec[1]

def horaSalida(horaActual,linea):
    horaActual=horaActual%86400 #garantizamos que no salga de las 24h
    if linea==1 or linea==2:
        if 1<=horaActual and horaActual<18000:
            return [18000,18000]
        if 18000<=horaActual and horaActual<21600:
            return [18000,600]
        if 21600<=horaActual and horaActual<34200:
            return [21600,300]
        if 34200<=horaActual and horaActual<36000:
            return [34200,600]
        if 36000<=horaActual and horaActual<52200:
            return [36000,900]
        if 52200<=horaActual and horaActual<61200:
            return [52200,600]
        if 61200<=horaActual and horaActual<75600:
            return [61200,300]
        if 75600<=horaActual and horaActual<81000:
            return [75600,600]
        if (81000<=horaActual and horaActual<=86400) or horaActual==0:
            return [81000,900]

    elif linea==3:
        if 0<=horaActual and horaActual<18000:
            return [18000,18000]
        if 18000<=horaActual and horaActual<41400:
            return [18000,900]
        if 41400<=horaActual and horaActual<63000:
            return [41400,900]
        if 63000<=horaActual and horaActual<82800:
            return [63000,900]
        if 82800<=horaActual and horaActual<=84600:
            return [84600,600]
        if 84600<horaActual and horaActual<=86400:
            return [104340,104340]



#Pasa una determinada hora a segundos, hecho para poder manejarse todo con segundos
def pasarASeg(horaReloj):
    hora,mins=horaReloj.split(':')
    return int(hora)*3600+int(mins)*60

#Pasa unos segundos a un formato horario, ideal tambien para devolver el resultado en horario y no segundos
def pasarAReloj(horaSeg,horaInicio):

    hLlegada=(horaInicio+horaSeg)%86400

    hora=0
    mins=0
    
    if hLlegada>3600:
        hora=hLlegada//3600
        mins=(hLlegada-hora*3600)//60

    else:
        mins=hLlegada//60
    
    return str(hora//10)+str(hora%10)+':'+str(mins//10)+str(mins%10)