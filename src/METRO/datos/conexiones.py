
# Conexiones directas del Metro de Monterrey y distancias en metros.
# Cada clave identifica a una estacion y su valor es una coleccion de tuplas del tipo:
# {estación_vecina: (distancia_en_metros, linea)}, con el valor linea definido para saber si se ha efectuado un trasbordo
# Valor de 0 significa que no existe conexion directa
# Hay valores repetidos para facilitar el algoritmo (talleres contiene bernabe y viceversa)
# MISMOS NOMBRES QUE EN FRONTEND

conexiones = {
    'talleres': {
        'san-bernabe': (1482, 1),
    },
    'san-bernabe': {
        'talleres': (1482, 1),
        'unnombread-modelo': (993, 1),
    },
    'unnombread-modelo': {
        'san-bernabe': (993, 1),
        'aztlan': (1346, 1),
    },
    'aztlan': {
        'unnombread-modelo': (1346, 1),
        'penitenciaria': (1100, 1),
    },
    'penitenciaria': {
        'aztlan': (1100, 1),
        'alfonso-reyes': (846, 1),
    },
    'alfonso-reyes': {
        'penitenciaria': (846, 1),
        'mitras': (1102, 1),
    },
    'mitras': {
        'alfonso-reyes': (1102, 1),
        'simon-bolivar': (810, 1),
    },
    'simon-bolivar': {
        'mitras': (810, 1),
        'hospital': (762, 1),
    },
    'hospital': {
        'simon-bolivar': (762, 1),
        'edison': (1380, 1),
    },
    'edison': {
        'hospital': (1380, 1),
        'central': (942, 1),
    },
    'central': {
        'edison': (942, 1),
        'cuauhtemoc': (763, 1),
    },
    'cuauhtemoc': {
        'central': (763, 1),
        'del-golfo': (1053, 1),
        'general-anaya': (1207, 2),
        'alameda': (1036, 2),
    },
    'del-golfo': {
        'cuauhtemoc': (1053, 1),
        'felix-u.gomez': (995, 1),
    },
    'felix-u.gomez': {
        'del-golfo': (995, 1),
        'arena-monterrey': (868, 1),
        'colonia-obrera': (676, 3),
        'metalurgicos': (669, 3),
    },
    'arena-monterrey': {
        'felix-u.gomez': (868, 1),
        'y-griega': (887, 1),
    },
    'y-griega': {
        'arena-monterrey': (887, 1),
        'eloy-cavazos': (1584, 1),
    },
    'eloy-cavazos': {
        'y-griega': (1584, 1),
        'lerdo-de-tejeda': (1203, 1),
    },
    'lerdo-de-tejeda': {
        'eloy-cavazos': (1203, 1),
        'exposicion': (685, 1),
    },
    'exposicion': {
        'lerdo-de-tejeda': (685, 1),
    },
    'sendero': {
        'santiago-tapia': (1080, 2),
    },
    'santiago-tapia': {
        'sendero': (1080, 2),
        'san-nicolas': (800, 2),
    },
    'san-nicolas': {
        'santiago-tapia': (800, 2),
        'anahuac': (1500, 2),
    },
    'anahuac': {
        'san-nicolas': (1500, 2),
        'universidad': (1812, 2),
    },
    'universidad': {
            'anahuac': (1812, 2),
        'niños-heroes': (864, 2),
    },
    'niños-heroes': {
        'universidad': (864, 2),
        'regina': (1069, 2),
    },
    'regina': {
        'niños-heroes': (1069, 2),
        'general-anaya': (1315, 2),
    },
    'general-anaya': {
        'cuauhtemoc': (1207, 2),
        'regina': (1315, 2),
    },
    'alameda': {
        'cuauhtemoc': (1036, 2),
        'fundadores': (533, 2),
    },
    'fundadores': {
        'alameda': (533, 2),
        'padre-mier': (597, 2),
    },
    'padre-mier': {
        'fundadores': (597, 2),
        'general-ignacio-zaragoza': (534, 2),
    },
    'general-ignacio-zaragoza': {
        'padre-mier': (534, 2),
        'santa-lucia': (1512, 3),
    },
    'santa-lucia': {
        'general-ignacio-zaragoza': (1512, 3),
        'colonia-obrera': (768, 3),
    },
    'colonia-obrera': {
        'felix-u.gomez': (676, 3),
        'santa-lucia': (768, 3),
    },
    'metalurgicos': {
        'felix-u.gomez': (669, 3),
        'moderna': (1247, 3),
    },
    'moderna': {
        'metalurgicos': (1247, 3),
        'ruiz-cortines': (539, 3),
    },
    'ruiz-cortines': {
        'moderna': (539, 3),
        'los-angeles': (700, 3),
    },
    'los-angeles': {
        'ruiz-cortines': (700, 3),
        'hospital-metropolitano': (1260, 3),
    },
    'hospital-metropolitano': {
        'los-angeles': (1260, 3),
    },
}