
# Coordenadas de las estaciones del Metro de Monterrey.
# MISMOS NOMBRES QUE EL FRONTEND
# Cada valor es una tupla (latitud, longitud)

estaciones = {
    'talleres': (25.75919047, -100.3684146),
    'san-bernabe': (25.74850775, -100.3616927),
    'unnombread-modelo': (25.74188963, -100.3551267),
    'aztlan': (25.73216065, -100.3472603),
    'penitenciaria': (25.72338753, -100.3425258),
    'alfonso-reyes': (25.7157877, -100.3424373),
    'mitras': (25.7060365, -100.3424481),
    'simon-bolivar': (25.6988126, -100.3431937),
    'hospital': (25.69201338, -100.3440828),
    'edison': (25.68719994, -100.3336436),
    'central': (25.68701389, -100.32429722),
    'cuauhtemoc': (25.68628326, -100.31687294862041),
    'del-golfo': (25.68510556, -100.30660556),
    'felix-u.gomez': (25.68404012, -100.29677783867292),
    'arena-monterrey': (25.68388541, -100.2881304),
    'y-griega': (25.68346988, -100.2794292),
    'eloy-cavazos': (25.68026945, -100.2642265),
    'lerdo-de-tejeda': (25.67983889, -100.25227500),
    'exposicion': (25.67953611, -100.24546944),
    'sendero': (25.76883568, -100.2928731),
    'santiago-tapia': (25.75950414, -100.2956383),
    'san-nicolas': (25.75260222, -100.297861),
    'anahuac': (25.7400189, -100.3025957),
    'universidad': (25.72453628, -100.3081853),
    'niños-heroes': (25.71715203, -100.31084225909527),
    'regina': (25.70808826, -100.3142209),
    'general-anaya': (25.69689521, -100.31700137430877),
    'alameda': (25.67705347, -100.31818300267621),
    'fundadores': (25.67230607, -100.3187858),
    'padre-mier': (25.66867563, -100.315455),
    'general-ignacio-zaragoza': (25.66775566, -100.310249429151),
    'hospital-metropolitano': (25.71403236, -100.2732992),
    'los-angeles': (25.7072141, -100.283173),
    'ruiz-cortines': (25.70334399, -100.28863454038417),
    'moderna': (25.70036161, -100.2928349),
    'metalurgicos': (25.68999416, -100.2960074),
    'colonia-obrera': (25.67809926, -100.2979882),
    'santa-lucia': (25.67185813, -100.29852727412882),
}


# Informacion sobre los costes adicionales que implicarian un transbordo en una estacion
# distancia recorrida y tiempo empleado, que muchas veces es distinto.

transbordos = {
    "cuauhtemoc": {"distancia": 150, "tiempo": 600},
    "felix-u.gomez": {"distancia": 100, "tiempo": 300},
    "general-ignacio-zaragoza": {"distancia": 0, "tiempo": 120}
}

def esTransbordo(estacion):
    esTransbordo=False
    
    for estacionTransbordo in transbordos.keys():
        if(estacion==estacionTransbordo):
            esTransbordo=True
            break
    
    return esTransbordo
