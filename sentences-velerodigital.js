// Fuente: El Velero Digital (www.elvelerodigital.com) — 30 oraciones simples resueltas (origen: 3º de Secundaria).
// Análisis tradicional adaptado a la paleta de SintaxBot. CCs específicos (CCL/CCT/CCM/CCC/CCF) inferidos del contexto
// donde el PDF solo dice 'CC'. Contracciones (del, al) como token único etiquetado Enl. Sujetos elípticos marcados con 'Ø'.
// 'MO' (modificador oracional como 'no', 'quizá') se etiqueta como Adv. 'NX' (nexo coordinante 'y') como Enl.
globalThis.SENTENCES_EXTRA = (globalThis.SENTENCES_EXTRA || []).concat([
    {
      "id": "vd01", "nivel": "avanzado",
      "oracion": "El encargado de la web se olvidó de la noticia de la suspensión del partido.",
      "tipo": "Oración predicativa activa intransitiva (verbo pronominal de régimen)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "El encargado de la web", "hijos": [
          { "funcion": "Det", "texto": "El" },
          { "funcion": "N", "texto": "encargado" },
          { "funcion": "CN", "texto": "de la web", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "la web", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "web" }
            ]}
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se olvidó de la noticia de la suspensión del partido", "hijos": [
          { "funcion": "Pron", "texto": "se" },
          { "funcion": "NV", "texto": "olvidó" },
          { "funcion": "CRég", "texto": "de la noticia de la suspensión del partido", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "la noticia de la suspensión del partido", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "noticia" },
              { "funcion": "CN", "texto": "de la suspensión del partido", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "Término", "texto": "la suspensión del partido", "hijos": [
                  { "funcion": "Det", "texto": "la" },
                  { "funcion": "N", "texto": "suspensión" },
                  { "funcion": "CN", "texto": "del partido", "hijos": [
                    { "funcion": "Enl", "texto": "del" },
                    { "funcion": "N", "texto": "partido" }
                  ]}
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Verbo pronominal 'olvidarse' (rige preposición 'de') → CRég. Encadenamiento sucesivo de CN: 'noticia DE la suspensión DEL partido'. La contracción 'del' (de + el) se trata como un único token etiquetado Enl."
    },
    {
      "id": "vd02", "nivel": "avanzado",
      "oracion": "Esa obra teatral tan interesante no la había leído nunca.",
      "tipo": "Oración predicativa activa transitiva (CD anticipado + clítico)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: yo)" },
        { "funcion": "PREDICADO VERBAL", "texto": "Esa obra teatral tan interesante no la había leído nunca", "hijos": [
          { "funcion": "CD", "texto": "Esa obra teatral tan interesante", "hijos": [
            { "funcion": "Det", "texto": "Esa" },
            { "funcion": "N", "texto": "obra" },
            { "funcion": "Adj", "texto": "teatral" },
            { "funcion": "CN", "texto": "tan interesante", "hijos": [
              { "funcion": "Adv", "texto": "tan" },
              { "funcion": "Adj", "texto": "interesante" }
            ]}
          ]},
          { "funcion": "Adv", "texto": "no" },
          { "funcion": "CD", "texto": "la" },
          { "funcion": "NV", "texto": "había leído" },
          { "funcion": "CCT", "texto": "nunca", "hijos": [
            { "funcion": "Adv", "texto": "nunca" }
          ]}
        ]}
      ],
      "explicacion": "El CD aparece dos veces: el sintagma nominal completo ('Esa obra teatral tan interesante') anticipado al inicio, y el pronombre clítico 'la' que lo retoma. 'No' es modificador oracional (negación) — aquí etiquetado como Adv. 'Había leído' es perífrasis verbal (pretérito pluscuamperfecto)."
    },
    {
      "id": "vd03", "nivel": "avanzado",
      "oracion": "Los quesos de nuestro vecino de piso olían a fragancia de azahar.",
      "tipo": "Oración predicativa activa intransitiva (verbo de régimen)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Los quesos de nuestro vecino de piso", "hijos": [
          { "funcion": "Det", "texto": "Los" },
          { "funcion": "N", "texto": "quesos" },
          { "funcion": "CN", "texto": "de nuestro vecino de piso", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "nuestro vecino de piso", "hijos": [
              { "funcion": "Det", "texto": "nuestro" },
              { "funcion": "N", "texto": "vecino" },
              { "funcion": "CN", "texto": "de piso", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "piso" }
              ]}
            ]}
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "olían a fragancia de azahar", "hijos": [
          { "funcion": "NV", "texto": "olían" },
          { "funcion": "CRég", "texto": "a fragancia de azahar", "hijos": [
            { "funcion": "Enl", "texto": "a" },
            { "funcion": "Término", "texto": "fragancia de azahar", "hijos": [
              { "funcion": "N", "texto": "fragancia" },
              { "funcion": "CN", "texto": "de azahar", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "azahar" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Verbo 'oler a' rige preposición → 'a fragancia de azahar' es CRég, no CCL. Doble anidamiento de CN tanto en el sujeto ('vecino DE piso') como en el CRég ('fragancia DE azahar')."
    },
    {
      "id": "vd04", "nivel": "intermedio",
      "oracion": "El venerable general cartaginés se vanagloriaba de sus conquistas.",
      "tipo": "Oración predicativa activa intransitiva (verbo pronominal de régimen)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "El venerable general cartaginés", "hijos": [
          { "funcion": "Det", "texto": "El" },
          { "funcion": "Adj", "texto": "venerable" },
          { "funcion": "N", "texto": "general" },
          { "funcion": "Adj", "texto": "cartaginés" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se vanagloriaba de sus conquistas", "hijos": [
          { "funcion": "Pron", "texto": "se" },
          { "funcion": "NV", "texto": "vanagloriaba" },
          { "funcion": "CRég", "texto": "de sus conquistas", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "sus conquistas", "hijos": [
              { "funcion": "Det", "texto": "sus" },
              { "funcion": "N", "texto": "conquistas" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Vanagloriarse' es verbo pronominal de régimen: el 'se' forma parte del verbo y 'de sus conquistas' es CRég. Sujeto con dos adjetivos (uno antepuesto, otro pospuesto al núcleo 'general')."
    },
    {
      "id": "vd05", "nivel": "avanzado",
      "oracion": "El baluarte fronterizo fue conquistado en aquel mismo instante por tropas españolas.",
      "tipo": "Oración predicativa pasiva analítica",
      "analisis": [
        { "funcion": "SUJETO (paciente)", "texto": "El baluarte fronterizo", "hijos": [
          { "funcion": "Det", "texto": "El" },
          { "funcion": "N", "texto": "baluarte" },
          { "funcion": "Adj", "texto": "fronterizo" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "fue conquistado en aquel mismo instante por tropas españolas", "hijos": [
          { "funcion": "NV", "texto": "fue conquistado" },
          { "funcion": "CCT", "texto": "en aquel mismo instante", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "aquel mismo instante", "hijos": [
              { "funcion": "Det", "texto": "aquel" },
              { "funcion": "Adj", "texto": "mismo" },
              { "funcion": "N", "texto": "instante" }
            ]}
          ]},
          { "funcion": "CAg", "texto": "por tropas españolas", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "Término", "texto": "tropas españolas", "hijos": [
              { "funcion": "N", "texto": "tropas" },
              { "funcion": "Adj", "texto": "españolas" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "Pasiva analítica con perífrasis 'fue conquistado'. El sujeto paciente ('El baluarte fronterizo') recibe la acción. 'Por tropas españolas' es CAg (sujeto agente en la activa equivalente)."
    },
    {
      "id": "vd06", "nivel": "avanzado",
      "oracion": "Los alumnos de tercero aguantaron silenciosos durante la clase de astronomía.",
      "tipo": "Oración predicativa activa intransitiva con complemento predicativo",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Los alumnos de tercero", "hijos": [
          { "funcion": "Det", "texto": "Los" },
          { "funcion": "N", "texto": "alumnos" },
          { "funcion": "CN", "texto": "de tercero", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "N", "texto": "tercero" }
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "aguantaron silenciosos durante la clase de astronomía", "hijos": [
          { "funcion": "NV", "texto": "aguantaron" },
          { "funcion": "CPred", "texto": "silenciosos", "hijos": [
            { "funcion": "Adj", "texto": "silenciosos" }
          ]},
          { "funcion": "CCT", "texto": "durante la clase de astronomía", "hijos": [
            { "funcion": "Enl", "texto": "durante" },
            { "funcion": "Término", "texto": "la clase de astronomía", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "clase" },
              { "funcion": "CN", "texto": "de astronomía", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "astronomía" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Silenciosos' es CPred: concuerda con el sujeto ('los alumnos', masc. plural) y modifica también al verbo. No es atributo porque 'aguantar' no es copulativo."
    },
    {
      "id": "vd07", "nivel": "intermedio",
      "oracion": "No antepongas tus quejas personales al bien de la clase.",
      "tipo": "Oración predicativa activa transitiva (verbo de régimen) — imperativa negativa",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: tú)" },
        { "funcion": "PREDICADO VERBAL", "texto": "No antepongas tus quejas personales al bien de la clase", "hijos": [
          { "funcion": "Adv", "texto": "No" },
          { "funcion": "NV", "texto": "antepongas" },
          { "funcion": "CD", "texto": "tus quejas personales", "hijos": [
            { "funcion": "Det", "texto": "tus" },
            { "funcion": "N", "texto": "quejas" },
            { "funcion": "Adj", "texto": "personales" }
          ]},
          { "funcion": "CRég", "texto": "al bien de la clase", "hijos": [
            { "funcion": "Enl", "texto": "al" },
            { "funcion": "Término", "texto": "bien de la clase", "hijos": [
              { "funcion": "N", "texto": "bien" },
              { "funcion": "CN", "texto": "de la clase", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "Término", "texto": "la clase", "hijos": [
                  { "funcion": "Det", "texto": "la" },
                  { "funcion": "N", "texto": "clase" }
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Anteponer X a Y' rige preposición 'a' → 'al bien de la clase' es CRég. 'Al' = a + el (contracción). 'No' es modificador oracional (negación); aquí se etiqueta como Adv."
    },
    {
      "id": "vd08", "nivel": "intermedio",
      "oracion": "Mañana en la celebración agasajaremos convenientemente a la campeona de ajedrez.",
      "tipo": "Oración predicativa activa transitiva (CD de persona con preposición 'a')",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: nosotros)" },
        { "funcion": "PREDICADO VERBAL", "texto": "Mañana en la celebración agasajaremos convenientemente a la campeona de ajedrez", "hijos": [
          { "funcion": "CCT", "texto": "Mañana", "hijos": [
            { "funcion": "Adv", "texto": "Mañana" }
          ]},
          { "funcion": "CCL", "texto": "en la celebración", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "la celebración", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "celebración" }
            ]}
          ]},
          { "funcion": "NV", "texto": "agasajaremos" },
          { "funcion": "CCM", "texto": "convenientemente", "hijos": [
            { "funcion": "Adv", "texto": "convenientemente" }
          ]},
          { "funcion": "CD", "texto": "a la campeona de ajedrez", "hijos": [
            { "funcion": "Enl", "texto": "a" },
            { "funcion": "Término", "texto": "la campeona de ajedrez", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "campeona" },
              { "funcion": "CN", "texto": "de ajedrez", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "ajedrez" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "El CD lleva preposición 'a' por referirse a persona ('a la campeona'). Tres CCs: tiempo ('Mañana'), lugar ('en la celebración'), modo ('convenientemente')."
    },
    {
      "id": "vd09", "nivel": "avanzado",
      "oracion": "Lorenzo se mostró insatisfecho con la clasificación.",
      "tipo": "Oración predicativa activa (verbo semicopulativo) con complemento predicativo",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Lorenzo", "hijos": [
          { "funcion": "N", "texto": "Lorenzo" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se mostró insatisfecho con la clasificación", "hijos": [
          { "funcion": "Pron", "texto": "se" },
          { "funcion": "NV", "texto": "mostró" },
          { "funcion": "CPred", "texto": "insatisfecho", "hijos": [
            { "funcion": "Adj", "texto": "insatisfecho" }
          ]},
          { "funcion": "CRég", "texto": "con la clasificación", "hijos": [
            { "funcion": "Enl", "texto": "con" },
            { "funcion": "Término", "texto": "la clasificación", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "clasificación" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Mostrarse' es semicopulativo y rige 'con' (insatisfecho con algo). 'Insatisfecho' es CPred (adjetivo que concuerda con el sujeto). 'Con la clasificación' es CRég del adjetivo CPred."
    },
    {
      "id": "vd10", "nivel": "avanzado",
      "oracion": "¿Se hizo daño con el clavo oxidado tu hermana Maribel?",
      "tipo": "Oración predicativa activa transitiva — interrogativa directa total (sujeto pospuesto)",
      "analisis": [
        { "funcion": "PREDICADO VERBAL", "texto": "Se hizo daño con el clavo oxidado", "hijos": [
          { "funcion": "Pron", "texto": "Se" },
          { "funcion": "NV", "texto": "hizo" },
          { "funcion": "CD", "texto": "daño", "hijos": [
            { "funcion": "N", "texto": "daño" }
          ]},
          { "funcion": "CCM", "texto": "con el clavo oxidado", "hijos": [
            { "funcion": "Enl", "texto": "con" },
            { "funcion": "Término", "texto": "el clavo oxidado", "hijos": [
              { "funcion": "Det", "texto": "el" },
              { "funcion": "N", "texto": "clavo" },
              { "funcion": "Adj", "texto": "oxidado" }
            ]}
          ]}
        ]},
        { "funcion": "SUJETO", "texto": "tu hermana Maribel", "hijos": [
          { "funcion": "Det", "texto": "tu" },
          { "funcion": "N", "texto": "hermana" },
          { "funcion": "CN", "texto": "Maribel", "hijos": [
            { "funcion": "N", "texto": "Maribel" }
          ]}
        ]}
      ],
      "explicacion": "Oración interrogativa total con sujeto pospuesto al PV. 'Se hizo daño' usa 'hacerse' (pronominal reflexivo). 'Maribel' va en aposición al núcleo 'hermana' (CN apositivo)."
    },
    {
      "id": "vd11", "nivel": "avanzado",
      "oracion": "El despido del entrenador había sido previsto con suficiente tiempo por los directivos.",
      "tipo": "Oración predicativa pasiva analítica",
      "analisis": [
        { "funcion": "SUJETO (paciente)", "texto": "El despido del entrenador", "hijos": [
          { "funcion": "Det", "texto": "El" },
          { "funcion": "N", "texto": "despido" },
          { "funcion": "CN", "texto": "del entrenador", "hijos": [
            { "funcion": "Enl", "texto": "del" },
            { "funcion": "N", "texto": "entrenador" }
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "había sido previsto con suficiente tiempo por los directivos", "hijos": [
          { "funcion": "NV", "texto": "había sido previsto" },
          { "funcion": "CCT", "texto": "con suficiente tiempo", "hijos": [
            { "funcion": "Enl", "texto": "con" },
            { "funcion": "Término", "texto": "suficiente tiempo", "hijos": [
              { "funcion": "Adj", "texto": "suficiente" },
              { "funcion": "N", "texto": "tiempo" }
            ]}
          ]},
          { "funcion": "CAg", "texto": "por los directivos", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "Término", "texto": "los directivos", "hijos": [
              { "funcion": "Det", "texto": "los" },
              { "funcion": "N", "texto": "directivos" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "Pasiva analítica con perífrasis compuesta 'había sido previsto'. CAg = 'por los directivos' (sería sujeto agente en activa)."
    },
    {
      "id": "vd12", "nivel": "intermedio",
      "oracion": "Nos tragamos un inmenso bocadillo de tortilla en la clase de matemáticas.",
      "tipo": "Oración predicativa activa transitiva (verbo pronominal)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: nosotros)" },
        { "funcion": "PREDICADO VERBAL", "texto": "Nos tragamos un inmenso bocadillo de tortilla en la clase de matemáticas", "hijos": [
          { "funcion": "Pron", "texto": "Nos" },
          { "funcion": "NV", "texto": "tragamos" },
          { "funcion": "CD", "texto": "un inmenso bocadillo de tortilla", "hijos": [
            { "funcion": "Det", "texto": "un" },
            { "funcion": "Adj", "texto": "inmenso" },
            { "funcion": "N", "texto": "bocadillo" },
            { "funcion": "CN", "texto": "de tortilla", "hijos": [
              { "funcion": "Enl", "texto": "de" },
              { "funcion": "N", "texto": "tortilla" }
            ]}
          ]},
          { "funcion": "CCL", "texto": "en la clase de matemáticas", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "la clase de matemáticas", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "clase" },
              { "funcion": "CN", "texto": "de matemáticas", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "matemáticas" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Tragarse' es pronominal: el 'Nos' forma parte del verbo (no es CD ni CI). 'Un inmenso bocadillo de tortilla' es CD con CN ('de tortilla') sobre el núcleo 'bocadillo'."
    },
    {
      "id": "vd13", "nivel": "avanzado",
      "oracion": "Mi hermano pequeño y su amigo escocés se telefonean casi diariamente.",
      "tipo": "Oración predicativa activa transitiva — recíproca (sujeto coordinado)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Mi hermano pequeño y su amigo escocés", "hijos": [
          { "funcion": "Det", "texto": "Mi" },
          { "funcion": "N", "texto": "hermano" },
          { "funcion": "Adj", "texto": "pequeño" },
          { "funcion": "Enl", "texto": "y" },
          { "funcion": "Det", "texto": "su" },
          { "funcion": "N", "texto": "amigo" },
          { "funcion": "Adj", "texto": "escocés" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se telefonean casi diariamente", "hijos": [
          { "funcion": "CD", "texto": "se" },
          { "funcion": "NV", "texto": "telefonean" },
          { "funcion": "CCM", "texto": "casi diariamente", "hijos": [
            { "funcion": "Adv", "texto": "casi" },
            { "funcion": "Adv", "texto": "diariamente" }
          ]}
        ]}
      ],
      "explicacion": "Recíproca directa: los dos miembros del sujeto coordinado se telefonean mutuamente, por lo que 'se' es CD (se llaman entre sí). 'Casi diariamente' es CCM con 'casi' modificando al adverbio 'diariamente'."
    },
    {
      "id": "vd14", "nivel": "avanzado",
      "oracion": "La esencia del romanticismo se capta perfectamente en ese cuadro de Friedrich.",
      "tipo": "Oración predicativa pasiva refleja",
      "analisis": [
        { "funcion": "SUJETO (paciente)", "texto": "La esencia del romanticismo", "hijos": [
          { "funcion": "Det", "texto": "La" },
          { "funcion": "N", "texto": "esencia" },
          { "funcion": "CN", "texto": "del romanticismo", "hijos": [
            { "funcion": "Enl", "texto": "del" },
            { "funcion": "N", "texto": "romanticismo" }
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se capta perfectamente en ese cuadro de Friedrich", "hijos": [
          { "funcion": "Pron", "texto": "se" },
          { "funcion": "NV", "texto": "capta" },
          { "funcion": "CCM", "texto": "perfectamente", "hijos": [
            { "funcion": "Adv", "texto": "perfectamente" }
          ]},
          { "funcion": "CCL", "texto": "en ese cuadro de Friedrich", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "ese cuadro de Friedrich", "hijos": [
              { "funcion": "Det", "texto": "ese" },
              { "funcion": "N", "texto": "cuadro" },
              { "funcion": "CN", "texto": "de Friedrich", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "Friedrich" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Pasiva refleja: 'se' + verbo en tercera persona. El sujeto paciente concuerda con el verbo. Equivale a la pasiva analítica 'La esencia del romanticismo es captada perfectamente...'."
    },
    {
      "id": "vd15", "nivel": "intermedio",
      "oracion": "La conciencia no le remuerde por su cobarde traición.",
      "tipo": "Oración predicativa activa intransitiva",
      "analisis": [
        { "funcion": "SUJETO", "texto": "La conciencia", "hijos": [
          { "funcion": "Det", "texto": "La" },
          { "funcion": "N", "texto": "conciencia" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "no le remuerde por su cobarde traición", "hijos": [
          { "funcion": "Adv", "texto": "no" },
          { "funcion": "CI", "texto": "le" },
          { "funcion": "NV", "texto": "remuerde" },
          { "funcion": "CCC", "texto": "por su cobarde traición", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "Término", "texto": "su cobarde traición", "hijos": [
              { "funcion": "Det", "texto": "su" },
              { "funcion": "Adj", "texto": "cobarde" },
              { "funcion": "N", "texto": "traición" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Le' es CI (sustituible por 'a él/ella'). 'Por su cobarde traición' indica la causa ('¿por qué?') → CCC."
    },
    {
      "id": "vd16", "nivel": "avanzado",
      "oracion": "Ana María siempre se pinta las uñas de rojo en el servicio de las niñas.",
      "tipo": "Oración predicativa activa transitiva — reflexiva indirecta",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ana María", "hijos": [
          { "funcion": "N", "texto": "Ana" },
          { "funcion": "N", "texto": "María" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "siempre se pinta las uñas de rojo en el servicio de las niñas", "hijos": [
          { "funcion": "CCT", "texto": "siempre", "hijos": [
            { "funcion": "Adv", "texto": "siempre" }
          ]},
          { "funcion": "CI", "texto": "se" },
          { "funcion": "NV", "texto": "pinta" },
          { "funcion": "CD", "texto": "las uñas", "hijos": [
            { "funcion": "Det", "texto": "las" },
            { "funcion": "N", "texto": "uñas" }
          ]},
          { "funcion": "CCM", "texto": "de rojo", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "N", "texto": "rojo" }
          ]},
          { "funcion": "CCL", "texto": "en el servicio de las niñas", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "el servicio de las niñas", "hijos": [
              { "funcion": "Det", "texto": "el" },
              { "funcion": "N", "texto": "servicio" },
              { "funcion": "CN", "texto": "de las niñas", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "Término", "texto": "las niñas", "hijos": [
                  { "funcion": "Det", "texto": "las" },
                  { "funcion": "N", "texto": "niñas" }
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Reflexiva indirecta: 'se' es CI ('a sí misma'). El CD es 'las uñas' (lo que pinta). 'De rojo' es CCM (¿cómo las pinta? → de rojo). 'En el servicio…' es CCL."
    },
    {
      "id": "vd17", "nivel": "avanzado",
      "oracion": "Tus hermanas se habían preparado con especial esmero para la visita a la tía Julieta.",
      "tipo": "Oración predicativa activa transitiva — reflexiva directa",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Tus hermanas", "hijos": [
          { "funcion": "Det", "texto": "Tus" },
          { "funcion": "N", "texto": "hermanas" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "se habían preparado con especial esmero para la visita a la tía Julieta", "hijos": [
          { "funcion": "CD", "texto": "se" },
          { "funcion": "NV", "texto": "habían preparado" },
          { "funcion": "CCM", "texto": "con especial esmero", "hijos": [
            { "funcion": "Enl", "texto": "con" },
            { "funcion": "Término", "texto": "especial esmero", "hijos": [
              { "funcion": "Adj", "texto": "especial" },
              { "funcion": "N", "texto": "esmero" }
            ]}
          ]},
          { "funcion": "CCF", "texto": "para la visita a la tía Julieta", "hijos": [
            { "funcion": "Enl", "texto": "para" },
            { "funcion": "Término", "texto": "la visita a la tía Julieta", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "visita" },
              { "funcion": "CN", "texto": "a la tía Julieta", "hijos": [
                { "funcion": "Enl", "texto": "a" },
                { "funcion": "Término", "texto": "la tía Julieta", "hijos": [
                  { "funcion": "Det", "texto": "la" },
                  { "funcion": "N", "texto": "tía" },
                  { "funcion": "CN", "texto": "Julieta", "hijos": [
                    { "funcion": "N", "texto": "Julieta" }
                  ]}
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Reflexiva directa: 'se' es CD (las hermanas se preparan a sí mismas). 'Habían preparado' es perífrasis verbal (pluscuamperfecto). 'Para la visita…' es CCF (¿para qué se prepararon?)."
    },
    {
      "id": "vd18", "nivel": "avanzado",
      "oracion": "Carlos y Javier me parecían unos histéricos el día de la final de Copa.",
      "tipo": "Oración copulativa (predicado nominal) — sujeto coordinado",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Carlos y Javier", "hijos": [
          { "funcion": "N", "texto": "Carlos" },
          { "funcion": "Enl", "texto": "y" },
          { "funcion": "N", "texto": "Javier" }
        ]},
        { "funcion": "PREDICADO NOMINAL", "texto": "me parecían unos histéricos el día de la final de Copa", "hijos": [
          { "funcion": "CI", "texto": "me" },
          { "funcion": "V. copulativo", "texto": "parecían" },
          { "funcion": "Atrib", "texto": "unos histéricos", "hijos": [
            { "funcion": "Det", "texto": "unos" },
            { "funcion": "N", "texto": "histéricos" }
          ]},
          { "funcion": "CCT", "texto": "el día de la final de Copa", "hijos": [
            { "funcion": "Det", "texto": "el" },
            { "funcion": "N", "texto": "día" },
            { "funcion": "CN", "texto": "de la final de Copa", "hijos": [
              { "funcion": "Enl", "texto": "de" },
              { "funcion": "Término", "texto": "la final de Copa", "hijos": [
                { "funcion": "Det", "texto": "la" },
                { "funcion": "N", "texto": "final" },
                { "funcion": "CN", "texto": "de Copa", "hijos": [
                  { "funcion": "Enl", "texto": "de" },
                  { "funcion": "N", "texto": "Copa" }
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Verbo copulativo 'parecer' → predicado nominal. El atributo 'unos histéricos' es sustituible por 'lo'. 'Me' es CI (a mí me parecían). 'El día de la final de Copa' es CCT (SN sin preposición)."
    },
    {
      "id": "vd19", "nivel": "avanzado",
      "oracion": "El abogado terminó el testamento de mi abuelo asistido por mi padre.",
      "tipo": "Oración predicativa activa transitiva con complemento predicativo del sujeto",
      "analisis": [
        { "funcion": "SUJETO", "texto": "El abogado", "hijos": [
          { "funcion": "Det", "texto": "El" },
          { "funcion": "N", "texto": "abogado" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "terminó el testamento de mi abuelo asistido por mi padre", "hijos": [
          { "funcion": "NV", "texto": "terminó" },
          { "funcion": "CD", "texto": "el testamento de mi abuelo", "hijos": [
            { "funcion": "Det", "texto": "el" },
            { "funcion": "N", "texto": "testamento" },
            { "funcion": "CN", "texto": "de mi abuelo", "hijos": [
              { "funcion": "Enl", "texto": "de" },
              { "funcion": "Término", "texto": "mi abuelo", "hijos": [
                { "funcion": "Det", "texto": "mi" },
                { "funcion": "N", "texto": "abuelo" }
              ]}
            ]}
          ]},
          { "funcion": "CPred", "texto": "asistido por mi padre", "hijos": [
            { "funcion": "Adj", "texto": "asistido" },
            { "funcion": "CAg", "texto": "por mi padre", "hijos": [
              { "funcion": "Enl", "texto": "por" },
              { "funcion": "Término", "texto": "mi padre", "hijos": [
                { "funcion": "Det", "texto": "mi" },
                { "funcion": "N", "texto": "padre" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Asistido' es CPred (participio que concuerda con el sujeto 'el abogado'). 'Por mi padre' funciona como CAg de ese participio."
    },
    {
      "id": "vd20", "nivel": "avanzado",
      "oracion": "A Álvaro le han devuelto el móvil por error.",
      "tipo": "Oración predicativa activa transitiva (CI duplicado)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: ellos)" },
        { "funcion": "PREDICADO VERBAL", "texto": "A Álvaro le han devuelto el móvil por error", "hijos": [
          { "funcion": "CI", "texto": "A Álvaro", "hijos": [
            { "funcion": "Enl", "texto": "A" },
            { "funcion": "N", "texto": "Álvaro" }
          ]},
          { "funcion": "CI", "texto": "le" },
          { "funcion": "NV", "texto": "han devuelto" },
          { "funcion": "CD", "texto": "el móvil", "hijos": [
            { "funcion": "Det", "texto": "el" },
            { "funcion": "N", "texto": "móvil" }
          ]},
          { "funcion": "CCC", "texto": "por error", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "N", "texto": "error" }
          ]}
        ]}
      ],
      "explicacion": "El CI aparece duplicado: el sintagma preposicional 'A Álvaro' y el pronombre clítico 'le'. 'Han devuelto' es perífrasis (pretérito perfecto compuesto). 'Por error' indica causa → CCC."
    },
    {
      "id": "vd21", "nivel": "avanzado",
      "oracion": "Su aventura con el coche robado era conocida por los compañeros de clase.",
      "tipo": "Oración predicativa pasiva analítica",
      "analisis": [
        { "funcion": "SUJETO (paciente)", "texto": "Su aventura con el coche robado", "hijos": [
          { "funcion": "Det", "texto": "Su" },
          { "funcion": "N", "texto": "aventura" },
          { "funcion": "CN", "texto": "con el coche robado", "hijos": [
            { "funcion": "Enl", "texto": "con" },
            { "funcion": "Término", "texto": "el coche robado", "hijos": [
              { "funcion": "Det", "texto": "el" },
              { "funcion": "N", "texto": "coche" },
              { "funcion": "Adj", "texto": "robado" }
            ]}
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "era conocida por los compañeros de clase", "hijos": [
          { "funcion": "NV", "texto": "era conocida" },
          { "funcion": "CAg", "texto": "por los compañeros de clase", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "Término", "texto": "los compañeros de clase", "hijos": [
              { "funcion": "Det", "texto": "los" },
              { "funcion": "N", "texto": "compañeros" },
              { "funcion": "CN", "texto": "de clase", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "N", "texto": "clase" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Pasiva analítica con 'era conocida'. Sujeto paciente con CN ('con el coche robado'). 'Por los compañeros de clase' es CAg."
    },
    {
      "id": "vd22", "nivel": "avanzado",
      "oracion": "Fue fichado por la policía tras la quema de los contenedores.",
      "tipo": "Oración predicativa pasiva analítica (sujeto elíptico)",
      "analisis": [
        { "funcion": "SUJETO (paciente)", "texto": "Ø (elíptico: él)" },
        { "funcion": "PREDICADO VERBAL", "texto": "Fue fichado por la policía tras la quema de los contenedores", "hijos": [
          { "funcion": "NV", "texto": "Fue fichado" },
          { "funcion": "CAg", "texto": "por la policía", "hijos": [
            { "funcion": "Enl", "texto": "por" },
            { "funcion": "Término", "texto": "la policía", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "policía" }
            ]}
          ]},
          { "funcion": "CCT", "texto": "tras la quema de los contenedores", "hijos": [
            { "funcion": "Enl", "texto": "tras" },
            { "funcion": "Término", "texto": "la quema de los contenedores", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "quema" },
              { "funcion": "CN", "texto": "de los contenedores", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "Término", "texto": "los contenedores", "hijos": [
                  { "funcion": "Det", "texto": "los" },
                  { "funcion": "N", "texto": "contenedores" }
                ]}
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Pasiva con sujeto paciente elíptico. 'Tras la quema…' es CCT (posterioridad temporal)."
    },
    {
      "id": "vd23", "nivel": "intermedio",
      "oracion": "La semana pasada me acordé de nuestra última visita a Barcelona.",
      "tipo": "Oración predicativa activa intransitiva (verbo pronominal de régimen)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (elíptico: yo)" },
        { "funcion": "PREDICADO VERBAL", "texto": "La semana pasada me acordé de nuestra última visita a Barcelona", "hijos": [
          { "funcion": "CCT", "texto": "La semana pasada", "hijos": [
            { "funcion": "Det", "texto": "La" },
            { "funcion": "N", "texto": "semana" },
            { "funcion": "Adj", "texto": "pasada" }
          ]},
          { "funcion": "Pron", "texto": "me" },
          { "funcion": "NV", "texto": "acordé" },
          { "funcion": "CRég", "texto": "de nuestra última visita a Barcelona", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "nuestra última visita a Barcelona", "hijos": [
              { "funcion": "Det", "texto": "nuestra" },
              { "funcion": "Adj", "texto": "última" },
              { "funcion": "N", "texto": "visita" },
              { "funcion": "CN", "texto": "a Barcelona", "hijos": [
                { "funcion": "Enl", "texto": "a" },
                { "funcion": "N", "texto": "Barcelona" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Acordarse de' es pronominal de régimen → 'de nuestra última visita…' es CRég. 'La semana pasada' es CCT (SN sin preposición)."
    },
    {
      "id": "vd24", "nivel": "avanzado",
      "oracion": "Nuestro profesor de historia quedó muy satisfecho con nuestra exposición.",
      "tipo": "Oración copulativa (verbo semicopulativo 'quedar')",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Nuestro profesor de historia", "hijos": [
          { "funcion": "Det", "texto": "Nuestro" },
          { "funcion": "N", "texto": "profesor" },
          { "funcion": "CN", "texto": "de historia", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "N", "texto": "historia" }
          ]}
        ]},
        { "funcion": "PREDICADO NOMINAL", "texto": "quedó muy satisfecho con nuestra exposición", "hijos": [
          { "funcion": "V. copulativo", "texto": "quedó" },
          { "funcion": "Atrib", "texto": "muy satisfecho con nuestra exposición", "hijos": [
            { "funcion": "Adv", "texto": "muy" },
            { "funcion": "Adj", "texto": "satisfecho" },
            { "funcion": "CN", "texto": "con nuestra exposición", "hijos": [
              { "funcion": "Enl", "texto": "con" },
              { "funcion": "Término", "texto": "nuestra exposición", "hijos": [
                { "funcion": "Det", "texto": "nuestra" },
                { "funcion": "N", "texto": "exposición" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "Verbo semicopulativo 'quedar' (≈ 'estar') → oración atributiva. 'Muy satisfecho con nuestra exposición' es atributo, dentro: 'muy' (Adv) modifica al adjetivo y 'con nuestra exposición' es complemento del adjetivo (en la paleta tradicional CAdj, aquí etiquetado como CN dentro del Atrib)."
    },
    {
      "id": "vd25", "nivel": "avanzado",
      "oracion": "Nosotros ya se lo advertíamos a ese chico.",
      "tipo": "Oración predicativa activa transitiva (CI duplicado, clíticos 'se lo')",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Nosotros", "hijos": [
          { "funcion": "Pron", "texto": "Nosotros" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "ya se lo advertíamos a ese chico", "hijos": [
          { "funcion": "CCT", "texto": "ya", "hijos": [
            { "funcion": "Adv", "texto": "ya" }
          ]},
          { "funcion": "CI", "texto": "se" },
          { "funcion": "CD", "texto": "lo" },
          { "funcion": "NV", "texto": "advertíamos" },
          { "funcion": "CI", "texto": "a ese chico", "hijos": [
            { "funcion": "Enl", "texto": "a" },
            { "funcion": "Término", "texto": "ese chico", "hijos": [
              { "funcion": "Det", "texto": "ese" },
              { "funcion": "N", "texto": "chico" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "Cluster de clíticos 'se lo': el 'se' es CI (sustituye a 'le' por eufonía cuando va con 'lo') y 'lo' es CD. El CI aparece duplicado: clítico ('se') + sintagma preposicional ('a ese chico')."
    },
    {
      "id": "vd26", "nivel": "avanzado",
      "oracion": "En la azotea había dos conejos enjaulados y un montón de palomas torcaces.",
      "tipo": "Oración predicativa activa transitiva — impersonal (haber existencial)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (oración impersonal: no hay sujeto)" },
        { "funcion": "PREDICADO VERBAL", "texto": "En la azotea había dos conejos enjaulados y un montón de palomas torcaces", "hijos": [
          { "funcion": "CCL", "texto": "En la azotea", "hijos": [
            { "funcion": "Enl", "texto": "En" },
            { "funcion": "Término", "texto": "la azotea", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "azotea" }
            ]}
          ]},
          { "funcion": "NV", "texto": "había" },
          { "funcion": "CD", "texto": "dos conejos enjaulados y un montón de palomas torcaces", "hijos": [
            { "funcion": "Det", "texto": "dos" },
            { "funcion": "N", "texto": "conejos" },
            { "funcion": "Adj", "texto": "enjaulados" },
            { "funcion": "Enl", "texto": "y" },
            { "funcion": "Det", "texto": "un" },
            { "funcion": "N", "texto": "montón" },
            { "funcion": "CN", "texto": "de palomas torcaces", "hijos": [
              { "funcion": "Enl", "texto": "de" },
              { "funcion": "Término", "texto": "palomas torcaces", "hijos": [
                { "funcion": "N", "texto": "palomas" },
                { "funcion": "Adj", "texto": "torcaces" }
              ]}
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Haber' existencial es siempre impersonal: no admite sujeto. Lo que parece sujeto ('dos conejos…') es en realidad CD (sustituible por 'los': 'los había'). CD coordinado con 'y'."
    },
    {
      "id": "vd27", "nivel": "intermedio",
      "oracion": "Los ejercicios de rehabilitación de una lesión constituyen una auténtica tortura.",
      "tipo": "Oración predicativa activa transitiva",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Los ejercicios de rehabilitación de una lesión", "hijos": [
          { "funcion": "Det", "texto": "Los" },
          { "funcion": "N", "texto": "ejercicios" },
          { "funcion": "CN", "texto": "de rehabilitación de una lesión", "hijos": [
            { "funcion": "Enl", "texto": "de" },
            { "funcion": "Término", "texto": "rehabilitación de una lesión", "hijos": [
              { "funcion": "N", "texto": "rehabilitación" },
              { "funcion": "CN", "texto": "de una lesión", "hijos": [
                { "funcion": "Enl", "texto": "de" },
                { "funcion": "Término", "texto": "una lesión", "hijos": [
                  { "funcion": "Det", "texto": "una" },
                  { "funcion": "N", "texto": "lesión" }
                ]}
              ]}
            ]}
          ]}
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "constituyen una auténtica tortura", "hijos": [
          { "funcion": "NV", "texto": "constituyen" },
          { "funcion": "CD", "texto": "una auténtica tortura", "hijos": [
            { "funcion": "Det", "texto": "una" },
            { "funcion": "Adj", "texto": "auténtica" },
            { "funcion": "N", "texto": "tortura" }
          ]}
        ]}
      ],
      "explicacion": "Sujeto con doble CN encadenado ('rehabilitación DE una lesión'). El CD ('una auténtica tortura') es sustituible por 'la': 'la constituyen'."
    },
    {
      "id": "vd28", "nivel": "principiante",
      "oracion": "La fotografía resultó borrosa.",
      "tipo": "Oración copulativa (verbo semicopulativo)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "La fotografía", "hijos": [
          { "funcion": "Det", "texto": "La" },
          { "funcion": "N", "texto": "fotografía" }
        ]},
        { "funcion": "PREDICADO NOMINAL", "texto": "resultó borrosa", "hijos": [
          { "funcion": "V. copulativo", "texto": "resultó" },
          { "funcion": "Atrib", "texto": "borrosa", "hijos": [
            { "funcion": "Adj", "texto": "borrosa" }
          ]}
        ]}
      ],
      "explicacion": "Oración atributiva simple con verbo semicopulativo 'resultar' (≈ 'ser'). El atributo 'borrosa' concuerda con el sujeto y es sustituible por 'lo': 'la fotografía lo resultó'."
    },
    {
      "id": "vd29", "nivel": "intermedio",
      "oracion": "Quizá el profesor no conozca la solución del ejercicio.",
      "tipo": "Oración predicativa activa transitiva (con modalizador y negación)",
      "analisis": [
        { "funcion": "SUJETO", "texto": "el profesor", "hijos": [
          { "funcion": "Det", "texto": "el" },
          { "funcion": "N", "texto": "profesor" }
        ]},
        { "funcion": "PREDICADO VERBAL", "texto": "Quizá no conozca la solución del ejercicio", "hijos": [
          { "funcion": "Adv", "texto": "Quizá" },
          { "funcion": "Adv", "texto": "no" },
          { "funcion": "NV", "texto": "conozca" },
          { "funcion": "CD", "texto": "la solución del ejercicio", "hijos": [
            { "funcion": "Det", "texto": "la" },
            { "funcion": "N", "texto": "solución" },
            { "funcion": "CN", "texto": "del ejercicio", "hijos": [
              { "funcion": "Enl", "texto": "del" },
              { "funcion": "N", "texto": "ejercicio" }
            ]}
          ]}
        ]}
      ],
      "explicacion": "'Quizá' es modalizador oracional (duda) — etiquetado como Adv en la paleta. 'No' es negación, también Adv. El CD lleva un CN encadenado ('solución DEL ejercicio')."
    },
    {
      "id": "vd30", "nivel": "avanzado",
      "oracion": "Aquel invierno en la sierra hizo excesivo frío.",
      "tipo": "Oración predicativa activa transitiva — impersonal meteorológica",
      "analisis": [
        { "funcion": "SUJETO", "texto": "Ø (oración impersonal meteorológica)" },
        { "funcion": "PREDICADO VERBAL", "texto": "Aquel invierno en la sierra hizo excesivo frío", "hijos": [
          { "funcion": "CCT", "texto": "Aquel invierno", "hijos": [
            { "funcion": "Det", "texto": "Aquel" },
            { "funcion": "N", "texto": "invierno" }
          ]},
          { "funcion": "CCL", "texto": "en la sierra", "hijos": [
            { "funcion": "Enl", "texto": "en" },
            { "funcion": "Término", "texto": "la sierra", "hijos": [
              { "funcion": "Det", "texto": "la" },
              { "funcion": "N", "texto": "sierra" }
            ]}
          ]},
          { "funcion": "NV", "texto": "hizo" },
          { "funcion": "CD", "texto": "excesivo frío", "hijos": [
            { "funcion": "Adj", "texto": "excesivo" },
            { "funcion": "N", "texto": "frío" }
          ]}
        ]}
      ],
      "explicacion": "Impersonal meteorológica: 'hacer' + sustantivo de fenómeno atmosférico ('frío'). No admite sujeto. 'Aquel invierno' es CCT (SN sin preposición) y 'en la sierra' es CCL."
    }
  ]);
