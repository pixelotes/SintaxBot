globalThis.SENTENCES_EXTRA = (globalThis.SENTENCES_EXTRA || []).concat([
{
id: 'c13',
nivel: 'principiante',
oracion: 'Ana abrió la ventana y Pedro encendió la luz.',
tipo: 'Oración compuesta coordinada copulativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Ana abrió la ventana', hijos: [
{ funcion: 'SUJETO', texto: 'Ana', hijos: [
{ funcion: 'N', texto: 'Ana' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'abrió la ventana', hijos: [
{ funcion: 'NV', texto: 'abrió' },
{ funcion: 'CD', texto: 'la ventana', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'ventana' }
]}
]}
]},
{ funcion: 'Nx', texto: 'y' },
{ funcion: 'Coordinada', texto: 'Pedro encendió la luz', hijos: [
{ funcion: 'SUJETO', texto: 'Pedro', hijos: [
{ funcion: 'N', texto: 'Pedro' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'encendió la luz', hijos: [
{ funcion: 'NV', texto: 'encendió' },
{ funcion: 'CD', texto: 'la luz', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'luz' }
]}
]}
]}
],
explicacion: 'La oración tiene dos proposiciones unidas por el nexo "y". Ambas expresan acciones que se suman. Cada proposición posee su propio sujeto y predicado.'
},
{
id: 'c14',
nivel: 'principiante',
oracion: 'Mi hermano hizo la cena y yo puse la mesa.',
tipo: 'Oración compuesta coordinada copulativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Mi hermano hizo la cena', hijos: [
{ funcion: 'SUJETO', texto: 'Mi hermano', hijos: [
{ funcion: 'Det', texto: 'Mi' },
{ funcion: 'N', texto: 'hermano' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'hizo la cena', hijos: [
{ funcion: 'NV', texto: 'hizo' },
{ funcion: 'CD', texto: 'la cena', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'cena' }
]}
]}
]},
{ funcion: 'Nx', texto: 'y' },
{ funcion: 'Coordinada', texto: 'yo puse la mesa', hijos: [
{ funcion: 'SUJETO', texto: 'yo', hijos: [
{ funcion: 'Pron', texto: 'yo' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'puse la mesa', hijos: [
{ funcion: 'NV', texto: 'puse' },
{ funcion: 'CD', texto: 'la mesa', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'mesa' }
]}
]}
]}
],
explicacion: 'Las dos proposiciones están coordinadas mediante la conjunción "y". La segunda añade información a la primera. Ninguna proposición depende de la otra.'
},
{
id: 'c15',
nivel: 'principiante',
oracion: 'O vienes ahora o salimos sin ti.',
tipo: 'Oración compuesta coordinada disyuntiva',
analisis: [
{ funcion: 'Prop. principal', texto: 'vienes ahora', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'vienes ahora', hijos: [
{ funcion: 'NV', texto: 'vienes' },
{ funcion: 'CCT', texto: 'ahora', hijos: [
{ funcion: 'Adv', texto: 'ahora' }
]}
]}
]},
{ funcion: 'Nx', texto: 'o' },
{ funcion: 'Coordinada', texto: 'salimos sin ti', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'salimos sin ti', hijos: [
{ funcion: 'NV', texto: 'salimos' },
{ funcion: 'CCM', texto: 'sin ti', hijos: [
{ funcion: 'Enl', texto: 'sin' },
{ funcion: 'Término', texto: 'ti', hijos: [
{ funcion: 'Pron', texto: 'ti' }
]}
]}
]}
]}
],
explicacion: 'La coordinación disyuntiva expresa una elección entre dos posibilidades. El nexo "o" une las dos opciones. Los sujetos están omitidos porque se entienden por el contexto.'
},
{
id: 'c16',
nivel: 'principiante',
oracion: 'Quería salir, pero empezó a llover.',
tipo: 'Oración compuesta coordinada adversativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Quería salir', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
{ funcion: 'PREDICADO VERBAL', texto: 'Quería salir', hijos: [
{ funcion: 'NV', texto: 'Quería' },
{ funcion: 'CD', texto: 'salir', hijos: [
{ funcion: 'NV', texto: 'salir' }
]}
]}
]},
{ funcion: 'Nx', texto: 'pero' },
{ funcion: 'Coordinada', texto: 'empezó a llover', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "ello")' },
{ funcion: 'PREDICADO VERBAL', texto: 'empezó a llover', hijos: [
{ funcion: 'NV', texto: 'empezó' },
{ funcion: 'CD', texto: 'a llover', hijos: [
{ funcion: 'NV', texto: 'llover' }
]}
]}
]}
],
explicacion: 'La conjunción "pero" une dos proposiciones que expresan contraste. La segunda acción impide o dificulta la primera. Ambas proposiciones son independientes.'
},
{
id: 's34',
nivel: 'principiante',
oracion: 'Marta dijo que llegaría tarde.',
tipo: 'Oración compuesta subordinada sustantiva de CD',
analisis: [
{ funcion: 'Prop. principal', texto: 'Marta dijo que llegaría tarde', hijos: [
{ funcion: 'SUJETO', texto: 'Marta', hijos: [
{ funcion: 'N', texto: 'Marta' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'dijo que llegaría tarde', hijos: [
{ funcion: 'NV', texto: 'dijo' },
{ funcion: 'CD', texto: 'que llegaría tarde', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que llegaría tarde', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "ella")' },
{ funcion: 'PREDICADO VERBAL', texto: 'llegaría tarde', hijos: [
{ funcion: 'NV', texto: 'llegaría' },
{ funcion: 'CCT', texto: 'tarde', hijos: [
{ funcion: 'Adv', texto: 'tarde' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada sustantiva funciona como CD del verbo "dijo". Puede sustituirse por "lo": "Marta lo dijo". El nexo "que" introduce la subordinada.'
},
{
id: 's35',
nivel: 'principiante',
oracion: 'Todos pensaban que el examen sería fácil.',
tipo: 'Oración compuesta subordinada sustantiva de CD',
analisis: [
{ funcion: 'Prop. principal', texto: 'Todos pensaban que el examen sería fácil', hijos: [
{ funcion: 'SUJETO', texto: 'Todos', hijos: [
{ funcion: 'Pron', texto: 'Todos' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'pensaban que el examen sería fácil', hijos: [
{ funcion: 'NV', texto: 'pensaban' },
{ funcion: 'CD', texto: 'que el examen sería fácil', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que el examen sería fácil', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'el examen', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'examen' }
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'sería fácil', hijos: [
{ funcion: 'V. copulativo', texto: 'sería' },
{ funcion: 'Atrib', texto: 'fácil', hijos: [
{ funcion: 'Adj', texto: 'fácil' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada completa el significado del verbo "pensaban". Funciona como complemento directo y puede sustituirse por "eso". El nexo "que" no tiene función dentro de la subordinada.'
},
{
id: 's36',
nivel: 'principiante',
oracion: 'Es importante que estudies cada día.',
tipo: 'Oración compuesta subordinada sustantiva de sujeto',
analisis: [
{ funcion: 'Prop. principal', texto: 'Es importante que estudies cada día', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que estudies cada día', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'estudies cada día', hijos: [
{ funcion: 'NV', texto: 'estudies' },
{ funcion: 'CCT', texto: 'cada día', hijos: [
{ funcion: 'Det', texto: 'cada' },
{ funcion: 'N', texto: 'día' }
]}
]}
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'Es importante', hijos: [
{ funcion: 'V. copulativo', texto: 'Es' },
{ funcion: 'Atrib', texto: 'importante', hijos: [
{ funcion: 'Adj', texto: 'importante' }
]}
]}
]}
],
explicacion: 'La subordinada sustantiva actúa como sujeto de la oración. Puede sustituirse por "eso": "Eso es importante". El verbo principal aparece en construcción impersonal.'
},
{
id: 's37',
nivel: 'principiante',
oracion: 'Carlos insistió en que lo acompañáramos.',
tipo: 'Oración compuesta subordinada sustantiva de CRég',
analisis: [
{ funcion: 'Prop. principal', texto: 'Carlos insistió en que lo acompañáramos', hijos: [
{ funcion: 'SUJETO', texto: 'Carlos', hijos: [
{ funcion: 'N', texto: 'Carlos' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'insistió en que lo acompañáramos', hijos: [
{ funcion: 'NV', texto: 'insistió' },
{ funcion: 'CRég', texto: 'en que lo acompañáramos', hijos: [
{ funcion: 'Enl', texto: 'en' },
{ funcion: 'Subord. sustantiva', texto: 'que lo acompañáramos', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'lo acompañáramos', hijos: [
{ funcion: 'CD', texto: 'lo', hijos: [
{ funcion: 'Pron', texto: 'lo' }
]},
{ funcion: 'NV', texto: 'acompañáramos' }
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada depende del verbo "insistir en", que necesita una preposición. Toda la subordinada funciona como complemento de régimen. El nexo "que" introduce el contenido de la insistencia.'
},
{
id: 's38',
nivel: 'principiante',
oracion: 'La verdad es que estoy cansado.',
tipo: 'Oración compuesta subordinada sustantiva de atributo',
analisis: [
{ funcion: 'Prop. principal', texto: 'La verdad es que estoy cansado', hijos: [
{ funcion: 'SUJETO', texto: 'La verdad', hijos: [
{ funcion: 'Det', texto: 'La' },
{ funcion: 'N', texto: 'verdad' }
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'es que estoy cansado', hijos: [
{ funcion: 'V. copulativo', texto: 'es' },
{ funcion: 'Atrib', texto: 'que estoy cansado', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que estoy cansado', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
{ funcion: 'PREDICADO NOMINAL', texto: 'estoy cansado', hijos: [
{ funcion: 'V. copulativo', texto: 'estoy' },
{ funcion: 'Atrib', texto: 'cansado', hijos: [
{ funcion: 'Adj', texto: 'cansado' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada sustantiva funciona como atributo del verbo "es". Expresa el contenido que se atribuye al sujeto "la verdad". El nexo "que" introduce la subordinada.'
},
{
id: 's39',
nivel: 'principiante',
oracion: 'El chico que canta es mi vecino.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'El chico que canta es mi vecino', hijos: [
{ funcion: 'SUJETO', texto: 'El chico que canta', hijos: [
{ funcion: 'Det', texto: 'El' },
{ funcion: 'N', texto: 'chico' },
{ funcion: 'Subord. adjetiva', texto: 'que canta', hijos: [
{ funcion: 'Rel', texto: 'que' },
{ funcion: 'PREDICADO VERBAL', texto: 'canta', hijos: [
{ funcion: 'NV', texto: 'canta' }
]}
]}
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'es mi vecino', hijos: [
{ funcion: 'V. copulativo', texto: 'es' },
{ funcion: 'Atrib', texto: 'mi vecino', hijos: [
{ funcion: 'Det', texto: 'mi' },
{ funcion: 'N', texto: 'vecino' }
]}
]}
]}
],
explicacion: 'La subordinada adjetiva modifica al sustantivo "chico". El relativo "que" funciona como sujeto del verbo "canta". La subordinada sirve para identificar al antecedente.'
},
{
id: 's40',
nivel: 'principiante',
oracion: 'La película que vimos ayer era muy divertida.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'La película que vimos ayer era muy divertida', hijos: [
{ funcion: 'SUJETO', texto: 'La película que vimos ayer', hijos: [
{ funcion: 'Det', texto: 'La' },
{ funcion: 'N', texto: 'película' },
{ funcion: 'Subord. adjetiva', texto: 'que vimos ayer', hijos: [
{ funcion: 'Rel', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'vimos ayer', hijos: [
{ funcion: 'NV', texto: 'vimos' },
{ funcion: 'CCT', texto: 'ayer', hijos: [
{ funcion: 'Adv', texto: 'ayer' }
]}
]}
]}
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'era muy divertida', hijos: [
{ funcion: 'V. copulativo', texto: 'era' },
{ funcion: 'Atrib', texto: 'muy divertida', hijos: [
{ funcion: 'Adv', texto: 'muy' },
{ funcion: 'Adj', texto: 'divertida' }
]}
]}
]}
],
explicacion: 'La subordinada adjetiva complementa al sustantivo "película". El relativo "que" funciona como CD del verbo "vimos". La subordinada especifica de qué película se habla.'
},
{
id: 's41',
nivel: 'principiante',
oracion: 'Fuimos al parque donde juegan los niños.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'Fuimos al parque donde juegan los niños', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'Fuimos al parque donde juegan los niños', hijos: [
{ funcion: 'NV', texto: 'Fuimos' },
{ funcion: 'CCL', texto: 'al parque donde juegan los niños', hijos: [
{ funcion: 'Enl', texto: 'a' },
{ funcion: 'Término', texto: 'el parque donde juegan los niños', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'parque' },
{ funcion: 'Subord. adjetiva', texto: 'donde juegan los niños', hijos: [
{ funcion: 'Rel', texto: 'donde' },
{ funcion: 'PREDICADO VERBAL', texto: 'juegan los niños', hijos: [
{ funcion: 'NV', texto: 'juegan' },
{ funcion: 'SUJETO', texto: 'los niños', hijos: [
{ funcion: 'Det', texto: 'los' },
{ funcion: 'N', texto: 'niños' }
]}
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adjetiva modifica al sustantivo "parque". El relativo "donde" aporta un significado de lugar y equivale a "en el que". La subordinada describe al antecedente.'
},
{
id: 's42',
nivel: 'principiante',
oracion: 'No salimos porque hacía mucho frío.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'No salimos porque hacía mucho frío', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'No salimos porque hacía mucho frío', hijos: [
{ funcion: 'NV', texto: 'salimos' },
{ funcion: 'CCC', texto: 'porque hacía mucho frío', hijos: [
{ funcion: 'Subord. adverbial', texto: 'porque hacía mucho frío', hijos: [
{ funcion: 'Nx', texto: 'porque' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "ello")' },
{ funcion: 'PREDICADO VERBAL', texto: 'hacía mucho frío', hijos: [
{ funcion: 'NV', texto: 'hacía' },
{ funcion: 'CD', texto: 'mucho frío', hijos: [
{ funcion: 'Adj', texto: 'mucho' },
{ funcion: 'N', texto: 'frío' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adverbial causal explica la razón de la acción principal. El nexo "porque" introduce la causa. Toda la subordinada funciona como complemento circunstancial de causa.'
},
{
id: 's43',
nivel: 'principiante',
oracion: 'Te llamé para que vinieras temprano.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Te llamé para que vinieras temprano', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
{ funcion: 'PREDICADO VERBAL', texto: 'Te llamé para que vinieras temprano', hijos: [
{ funcion: 'CI', texto: 'Te', hijos: [
{ funcion: 'Pron', texto: 'Te' }
]},
{ funcion: 'NV', texto: 'llamé' },
{ funcion: 'CCF', texto: 'para que vinieras temprano', hijos: [
{ funcion: 'Subord. adverbial', texto: 'para que vinieras temprano', hijos: [
{ funcion: 'Nx', texto: 'para que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'vinieras temprano', hijos: [
{ funcion: 'NV', texto: 'vinieras' },
{ funcion: 'CCT', texto: 'temprano', hijos: [
{ funcion: 'Adv', texto: 'temprano' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adverbial final expresa el objetivo de la acción principal. El nexo "para que" introduce la finalidad. La subordinada funciona como complemento circunstancial de finalidad.'
},
{
id: 's44',
nivel: 'principiante',
oracion: 'Si estudias más, aprobarás el examen.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'aprobarás el examen', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'aprobarás el examen', hijos: [
{ funcion: 'NV', texto: 'aprobarás' },
{ funcion: 'CD', texto: 'el examen', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'examen' }
]}
]}
]},
{ funcion: 'Subord. adverbial', texto: 'Si estudias más', hijos: [
{ funcion: 'Nx', texto: 'Si' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'estudias más', hijos: [
{ funcion: 'NV', texto: 'estudias' },
{ funcion: 'CCM', texto: 'más', hijos: [
{ funcion: 'Adv', texto: 'más' }
]}
]}
]}
],
explicacion: 'La subordinada adverbial condicional expresa una condición necesaria. El nexo "si" introduce la hipótesis. La acción principal depende del cumplimiento de la subordinada.'
}
]);
