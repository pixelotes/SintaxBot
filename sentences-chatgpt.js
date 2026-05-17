globalThis.SENTENCES_EXTRA = (globalThis.SENTENCES_EXTRA || []).concat([
{
id: 'c01',
nivel: 'avanzado',
oracion: 'Laura terminó el informe y sus compañeros prepararon la presentación.',
tipo: 'Oración compuesta coordinada copulativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Laura terminó el informe', hijos: [
{ funcion: 'SUJETO', texto: 'Laura', hijos: [
{ funcion: 'N', texto: 'Laura' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'terminó el informe', hijos: [
{ funcion: 'NV', texto: 'terminó' },
{ funcion: 'CD', texto: 'el informe', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'informe' }
]}
]}
]},
{ funcion: 'Nx', texto: 'y' },
{ funcion: 'Coordinada', texto: 'sus compañeros prepararon la presentación', hijos: [
{ funcion: 'SUJETO', texto: 'sus compañeros', hijos: [
{ funcion: 'Det', texto: 'sus' },
{ funcion: 'N', texto: 'compañeros' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'prepararon la presentación', hijos: [
{ funcion: 'NV', texto: 'prepararon' },
{ funcion: 'CD', texto: 'la presentación', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'presentación' }
]}
]}
]}
],
explicacion: 'La oración está formada por dos proposiciones unidas mediante la conjunción copulativa "y". Ambas proposiciones tienen independencia sintáctica y aportan información que se suma. No existe relación de dependencia entre ellas.'
},
{
id: 'c02',
nivel: 'avanzado',
oracion: 'El director explicó las normas y los alumnos tomaron apuntes rápidamente.',
tipo: 'Oración compuesta coordinada copulativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'El director explicó las normas', hijos: [
{ funcion: 'SUJETO', texto: 'El director', hijos: [
{ funcion: 'Det', texto: 'El' },
{ funcion: 'N', texto: 'director' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'explicó las normas', hijos: [
{ funcion: 'NV', texto: 'explicó' },
{ funcion: 'CD', texto: 'las normas', hijos: [
{ funcion: 'Det', texto: 'las' },
{ funcion: 'N', texto: 'normas' }
]}
]}
]},
{ funcion: 'Nx', texto: 'y' },
{ funcion: 'Coordinada', texto: 'los alumnos tomaron apuntes rápidamente', hijos: [
{ funcion: 'SUJETO', texto: 'los alumnos', hijos: [
{ funcion: 'Det', texto: 'los' },
{ funcion: 'N', texto: 'alumnos' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'tomaron apuntes rápidamente', hijos: [
{ funcion: 'NV', texto: 'tomaron' },
{ funcion: 'CD', texto: 'apuntes', hijos: [
{ funcion: 'N', texto: 'apuntes' }
]},
{ funcion: 'CCM', texto: 'rápidamente', hijos: [
{ funcion: 'Adv', texto: 'rápidamente' }
]}
]}
]}
],
explicacion: 'Se trata de una coordinación copulativa introducida por el nexo "y". Las dos proposiciones mantienen la misma jerarquía sintáctica. La segunda añade una acción relacionada con la primera.'
},
{
id: 'c03',
nivel: 'avanzado',
oracion: 'O estudias con constancia o repetirás el examen en junio.',
tipo: 'Oración compuesta coordinada disyuntiva',
analisis: [
{ funcion: 'Prop. principal', texto: 'estudias con constancia', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'estudias con constancia', hijos: [
{ funcion: 'NV', texto: 'estudias' },
{ funcion: 'CCM', texto: 'con constancia', hijos: [
{ funcion: 'Enl', texto: 'con' },
{ funcion: 'Término', texto: 'constancia', hijos: [
{ funcion: 'N', texto: 'constancia' }
]}
]}
]}
]},
{ funcion: 'Nx', texto: 'o' },
{ funcion: 'Coordinada', texto: 'repetirás el examen en junio', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'repetirás el examen en junio', hijos: [
{ funcion: 'NV', texto: 'repetirás' },
{ funcion: 'CD', texto: 'el examen', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'examen' }
]},
{ funcion: 'CCT', texto: 'en junio', hijos: [
{ funcion: 'Enl', texto: 'en' },
{ funcion: 'Término', texto: 'junio', hijos: [
{ funcion: 'N', texto: 'junio' }
]}
]}
]}
]}
],
explicacion: 'La coordinación disyuntiva expresa una alternativa entre dos acciones. El nexo "o" introduce las dos posibilidades excluyentes. El sujeto es elíptico en ambas proposiciones.'
},
{
id: 'c04',
nivel: 'avanzado',
oracion: 'Intenté llamarte, pero tu teléfono estaba apagado.',
tipo: 'Oración compuesta coordinada adversativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Intenté llamarte', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
{ funcion: 'PREDICADO VERBAL', texto: 'Intenté llamarte', hijos: [
{ funcion: 'NV', texto: 'Intenté' },
{ funcion: 'CD', texto: 'llamarte', hijos: [
{ funcion: 'NV', texto: 'llamarte' }
]}
]}
]},
{ funcion: 'Nx', texto: 'pero' },
{ funcion: 'Coordinada', texto: 'tu teléfono estaba apagado', hijos: [
{ funcion: 'SUJETO', texto: 'tu teléfono', hijos: [
{ funcion: 'Det', texto: 'tu' },
{ funcion: 'N', texto: 'teléfono' }
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'estaba apagado', hijos: [
{ funcion: 'V. copulativo', texto: 'estaba' },
{ funcion: 'Atrib', texto: 'apagado', hijos: [
{ funcion: 'Adj', texto: 'apagado' }
]}
]}
]}
],
explicacion: 'La conjunción adversativa "pero" contrapone el contenido de las dos proposiciones. La segunda expresa una dificultad que impide la acción de la primera. Ambas proposiciones son sintácticamente independientes.'
},
{
id: 's01',
nivel: 'avanzado',
oracion: 'La profesora explicó que el examen incluiría comentarios de texto.',
tipo: 'Oración compuesta subordinada sustantiva de CD',
analisis: [
{ funcion: 'Prop. principal', texto: 'La profesora explicó que el examen incluiría comentarios de texto', hijos: [
{ funcion: 'SUJETO', texto: 'La profesora', hijos: [
{ funcion: 'Det', texto: 'La' },
{ funcion: 'N', texto: 'profesora' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'explicó que el examen incluiría comentarios de texto', hijos: [
{ funcion: 'NV', texto: 'explicó' },
{ funcion: 'CD', texto: 'que el examen incluiría comentarios de texto', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que el examen incluiría comentarios de texto', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'el examen', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'examen' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'incluiría comentarios de texto', hijos: [
{ funcion: 'NV', texto: 'incluiría' },
{ funcion: 'CD', texto: 'comentarios de texto', hijos: [
{ funcion: 'N', texto: 'comentarios' },
{ funcion: 'CN', texto: 'de texto', hijos: [
{ funcion: 'Enl', texto: 'de' },
{ funcion: 'Término', texto: 'texto', hijos: [
{ funcion: 'N', texto: 'texto' }
]}
]}
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada sustantiva funciona como CD del verbo "explicó". Puede sustituirse por el pronombre "lo": "La profesora lo explicó". El nexo "que" introduce una proposición completiva.'
},
{
id: 's02',
nivel: 'avanzado',
oracion: 'Todos esperaban que el equipo reaccionara en la segunda parte.',
tipo: 'Oración compuesta subordinada sustantiva de CD',
analisis: [
{ funcion: 'Prop. principal', texto: 'Todos esperaban que el equipo reaccionara en la segunda parte', hijos: [
{ funcion: 'SUJETO', texto: 'Todos', hijos: [
{ funcion: 'Pron', texto: 'Todos' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'esperaban que el equipo reaccionara en la segunda parte', hijos: [
{ funcion: 'NV', texto: 'esperaban' },
{ funcion: 'CD', texto: 'que el equipo reaccionara en la segunda parte', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que el equipo reaccionara en la segunda parte', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'el equipo', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'equipo' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'reaccionara en la segunda parte', hijos: [
{ funcion: 'NV', texto: 'reaccionara' },
{ funcion: 'CCT', texto: 'en la segunda parte', hijos: [
{ funcion: 'Enl', texto: 'en' },
{ funcion: 'Término', texto: 'la segunda parte', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'Adj', texto: 'segunda' },
{ funcion: 'N', texto: 'parte' }
]}
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada introducida por "que" desempeña la función de CD del verbo "esperaban". La oración subordinada expresa el contenido de la expectativa. Puede sustituirse por "eso" o "lo".'
},
{
id: 's03',
nivel: 'avanzado',
oracion: 'Es conveniente que revises las fuentes antes de publicar el trabajo.',
tipo: 'Oración compuesta subordinada sustantiva de sujeto',
analisis: [
{ funcion: 'Prop. principal', texto: 'Es conveniente que revises las fuentes antes de publicar el trabajo', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que revises las fuentes antes de publicar el trabajo', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'revises las fuentes antes de publicar el trabajo', hijos: [
{ funcion: 'NV', texto: 'revises' },
{ funcion: 'CD', texto: 'las fuentes', hijos: [
{ funcion: 'Det', texto: 'las' },
{ funcion: 'N', texto: 'fuentes' }
]},
{ funcion: 'CCT', texto: 'antes de publicar el trabajo', hijos: [
{ funcion: 'Enl', texto: 'antes de' },
{ funcion: 'Término', texto: 'publicar el trabajo', hijos: [
{ funcion: 'NV', texto: 'publicar' },
{ funcion: 'CD', texto: 'el trabajo', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'trabajo' }
]}
]}
]}
]}
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'Es conveniente', hijos: [
{ funcion: 'V. copulativo', texto: 'Es' },
{ funcion: 'Atrib', texto: 'conveniente', hijos: [
{ funcion: 'Adj', texto: 'conveniente' }
]}
]}
]}
],
explicacion: 'La subordinada sustantiva actúa como sujeto de la oración principal. Puede comprobarse sustituyéndola por "eso": "Eso es conveniente". El nexo "que" introduce una completiva sin valor relativo.'
},
{
id: 's04',
nivel: 'avanzado',
oracion: 'El investigador insistió en que los datos fueran revisados otra vez.',
tipo: 'Oración compuesta subordinada sustantiva de CRég',
analisis: [
{ funcion: 'Prop. principal', texto: 'El investigador insistió en que los datos fueran revisados otra vez', hijos: [
{ funcion: 'SUJETO', texto: 'El investigador', hijos: [
{ funcion: 'Det', texto: 'El' },
{ funcion: 'N', texto: 'investigador' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'insistió en que los datos fueran revisados otra vez', hijos: [
{ funcion: 'NV', texto: 'insistió' },
{ funcion: 'CRég', texto: 'en que los datos fueran revisados otra vez', hijos: [
{ funcion: 'Enl', texto: 'en' },
{ funcion: 'Subord. sustantiva', texto: 'que los datos fueran revisados otra vez', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO (paciente)', texto: 'los datos', hijos: [
{ funcion: 'Det', texto: 'los' },
{ funcion: 'N', texto: 'datos' }
]},
{ funcion: 'PREDICADO VERBAL (pasivo)', texto: 'fueran revisados otra vez', hijos: [
{ funcion: 'NV (pasiva perifrástica)', texto: 'fueran revisados' },
{ funcion: 'CCT', texto: 'otra vez', hijos: [
{ funcion: 'Adv', texto: 'otra vez' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada sustantiva depende del régimen verbal de "insistir en". El complemento no puede omitirse sin alterar el significado del verbo. La subordinada aparece introducida por la conjunción "que".'
},
{
id: 's05',
nivel: 'avanzado',
oracion: 'La realidad es que muchos jóvenes leen más de lo que parece.',
tipo: 'Oración compuesta subordinada sustantiva de atributo',
analisis: [
{ funcion: 'Prop. principal', texto: 'La realidad es que muchos jóvenes leen más de lo que parece', hijos: [
{ funcion: 'SUJETO', texto: 'La realidad', hijos: [
{ funcion: 'Det', texto: 'La' },
{ funcion: 'N', texto: 'realidad' }
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'es que muchos jóvenes leen más de lo que parece', hijos: [
{ funcion: 'V. copulativo', texto: 'es' },
{ funcion: 'Atrib', texto: 'que muchos jóvenes leen más de lo que parece', hijos: [
{ funcion: 'Subord. sustantiva', texto: 'que muchos jóvenes leen más de lo que parece', hijos: [
{ funcion: 'Nx', texto: 'que' },
{ funcion: 'SUJETO', texto: 'muchos jóvenes', hijos: [
{ funcion: 'Det', texto: 'muchos' },
{ funcion: 'N', texto: 'jóvenes' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'leen más de lo que parece', hijos: [
{ funcion: 'NV', texto: 'leen' },
{ funcion: 'CCM', texto: 'más de lo que parece', hijos: [
{ funcion: 'Adv', texto: 'más' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada sustantiva funciona como atributo del verbo copulativo "es". Toda la subordinada equivale a una cualidad o contenido atribuido al sujeto. El nexo "que" introduce la proposición completiva.'
},
{
id: 's06',
nivel: 'avanzado',
oracion: 'Los estudiantes que participaron en el debate recibieron un diploma.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'Los estudiantes que participaron en el debate recibieron un diploma', hijos: [
{ funcion: 'SUJETO', texto: 'Los estudiantes que participaron en el debate', hijos: [
{ funcion: 'Det', texto: 'Los' },
{ funcion: 'N', texto: 'estudiantes' },
{ funcion: 'Subord. adjetiva', texto: 'que participaron en el debate', hijos: [
{ funcion: 'Rel', texto: 'que' },
{ funcion: 'PREDICADO VERBAL', texto: 'participaron en el debate', hijos: [
{ funcion: 'NV', texto: 'participaron' },
{ funcion: 'CCL', texto: 'en el debate', hijos: [
{ funcion: 'Enl', texto: 'en' },
{ funcion: 'Término', texto: 'el debate', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'debate' }
]}
]}
]}
]}
]},
{ funcion: 'PREDICADO VERBAL', texto: 'recibieron un diploma', hijos: [
{ funcion: 'NV', texto: 'recibieron' },
{ funcion: 'CD', texto: 'un diploma', hijos: [
{ funcion: 'Det', texto: 'un' },
{ funcion: 'N', texto: 'diploma' }
]}
]}
]}
],
explicacion: 'La subordinada adjetiva modifica al sustantivo "estudiantes". El relativo "que" funciona como sujeto de la subordinada. La proposición aporta una característica que restringe el significado del antecedente.'
},
{
id: 's07',
nivel: 'avanzado',
oracion: 'La novela que recomendaste ayer ya está agotada.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'La novela que recomendaste ayer ya está agotada', hijos: [
{ funcion: 'SUJETO', texto: 'La novela que recomendaste ayer', hijos: [
{ funcion: 'Det', texto: 'La' },
{ funcion: 'N', texto: 'novela' },
{ funcion: 'Subord. adjetiva', texto: 'que recomendaste ayer', hijos: [
{ funcion: 'Rel', texto: 'que' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'recomendaste ayer', hijos: [
{ funcion: 'NV', texto: 'recomendaste' },
{ funcion: 'CCT', texto: 'ayer', hijos: [
{ funcion: 'Adv', texto: 'ayer' }
]}
]}
]}
]},
{ funcion: 'PREDICADO NOMINAL', texto: 'ya está agotada', hijos: [
{ funcion: 'CCM', texto: 'ya', hijos: [
{ funcion: 'Adv', texto: 'ya' }
]},
{ funcion: 'V. copulativo', texto: 'está' },
{ funcion: 'Atrib', texto: 'agotada', hijos: [
{ funcion: 'Adj', texto: 'agotada' }
]}
]}
]}
],
explicacion: 'La subordinada adjetiva especifica a qué novela se hace referencia. El relativo "que" funciona como CD del verbo "recomendaste", aunque no se repite explícitamente. La subordinada depende del sustantivo antecedente "novela".'
},
{
id: 's08',
nivel: 'avanzado',
oracion: 'Visitamos una ciudad donde conviven varias culturas.',
tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
analisis: [
{ funcion: 'Prop. principal', texto: 'Visitamos una ciudad donde conviven varias culturas', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
{ funcion: 'PREDICADO VERBAL', texto: 'Visitamos una ciudad donde conviven varias culturas', hijos: [
{ funcion: 'NV', texto: 'Visitamos' },
{ funcion: 'CD', texto: 'una ciudad donde conviven varias culturas', hijos: [
{ funcion: 'Det', texto: 'una' },
{ funcion: 'N', texto: 'ciudad' },
{ funcion: 'Subord. adjetiva', texto: 'donde conviven varias culturas', hijos: [
{ funcion: 'Rel', texto: 'donde' },
{ funcion: 'PREDICADO VERBAL', texto: 'conviven varias culturas', hijos: [
{ funcion: 'NV', texto: 'conviven' },
{ funcion: 'SUJETO', texto: 'varias culturas', hijos: [
{ funcion: 'Det', texto: 'varias' },
{ funcion: 'N', texto: 'culturas' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adjetiva modifica al sustantivo "ciudad". El relativo adverbial "donde" introduce una referencia locativa y equivale a "en la que". La subordinada aporta información descriptiva sobre el antecedente.'
},
{
id: 's09',
nivel: 'avanzado',
oracion: 'El concierto se suspendió porque una tormenta dañó el escenario.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'El concierto se suspendió porque una tormenta dañó el escenario', hijos: [
{ funcion: 'SUJETO', texto: 'El concierto', hijos: [
{ funcion: 'Det', texto: 'El' },
{ funcion: 'N', texto: 'concierto' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'se suspendió porque una tormenta dañó el escenario', hijos: [
{ funcion: 'NV', texto: 'se suspendió' },
{ funcion: 'CCC', texto: 'porque una tormenta dañó el escenario', hijos: [
{ funcion: 'Subord. adverbial', texto: 'porque una tormenta dañó el escenario', hijos: [
{ funcion: 'Nx', texto: 'porque' },
{ funcion: 'SUJETO', texto: 'una tormenta', hijos: [
{ funcion: 'Det', texto: 'una' },
{ funcion: 'N', texto: 'tormenta' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'dañó el escenario', hijos: [
{ funcion: 'NV', texto: 'dañó' },
{ funcion: 'CD', texto: 'el escenario', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'escenario' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adverbial causal expresa la causa de la acción principal. El nexo "porque" introduce la razón por la que se suspendió el concierto. Toda la subordinada funciona como complemento circunstancial de causa.'
},
{
id: 's10',
nivel: 'avanzado',
oracion: 'Los voluntarios repartieron folletos para que más personas conocieran la campaña.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'Los voluntarios repartieron folletos para que más personas conocieran la campaña', hijos: [
{ funcion: 'SUJETO', texto: 'Los voluntarios', hijos: [
{ funcion: 'Det', texto: 'Los' },
{ funcion: 'N', texto: 'voluntarios' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'repartieron folletos para que más personas conocieran la campaña', hijos: [
{ funcion: 'NV', texto: 'repartieron' },
{ funcion: 'CD', texto: 'folletos', hijos: [
{ funcion: 'N', texto: 'folletos' }
]},
{ funcion: 'CCF', texto: 'para que más personas conocieran la campaña', hijos: [
{ funcion: 'Subord. adverbial', texto: 'para que más personas conocieran la campaña', hijos: [
{ funcion: 'Nx', texto: 'para que' },
{ funcion: 'SUJETO', texto: 'más personas', hijos: [
{ funcion: 'Det', texto: 'más' },
{ funcion: 'N', texto: 'personas' }
]},
{ funcion: 'PREDICADO VERBAL', texto: 'conocieran la campaña', hijos: [
{ funcion: 'NV', texto: 'conocieran' },
{ funcion: 'CD', texto: 'la campaña', hijos: [
{ funcion: 'Det', texto: 'la' },
{ funcion: 'N', texto: 'campaña' }
]}
]}
]}
]}
]}
]}
],
explicacion: 'La subordinada adverbial final indica la finalidad de la acción principal. El nexo "para que" introduce el objetivo perseguido. Toda la proposición subordinada funciona como complemento circunstancial de finalidad.'
},
{
id: 's11',
nivel: 'avanzado',
oracion: 'Si organizas bien el tiempo, podrás terminar el proyecto esta semana.',
tipo: 'Oración compuesta subordinada adverbial temporal/locativa/modal/causal/final/condicional/concesiva/consecutiva/comparativa',
analisis: [
{ funcion: 'Prop. principal', texto: 'podrás terminar el proyecto esta semana', hijos: [
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'podrás terminar el proyecto esta semana', hijos: [
{ funcion: 'NV', texto: 'podrás terminar' },
{ funcion: 'CD', texto: 'el proyecto', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'proyecto' }
]},
{ funcion: 'CCT', texto: 'esta semana', hijos: [
{ funcion: 'Det', texto: 'esta' },
{ funcion: 'N', texto: 'semana' }
]}
]}
]},
{ funcion: 'Subord. adverbial', texto: 'Si organizas bien el tiempo', hijos: [
{ funcion: 'Nx', texto: 'Si' },
{ funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
{ funcion: 'PREDICADO VERBAL', texto: 'organizas bien el tiempo', hijos: [
{ funcion: 'NV', texto: 'organizas' },
{ funcion: 'CCM', texto: 'bien', hijos: [
{ funcion: 'Adv', texto: 'bien' }
]},
{ funcion: 'CD', texto: 'el tiempo', hijos: [
{ funcion: 'Det', texto: 'el' },
{ funcion: 'N', texto: 'tiempo' }
]}
]}
]}
],
explicacion: 'La subordinada adverbial condicional expresa la condición necesaria para que se cumpla la acción principal. El nexo "si" introduce la hipótesis. La proposición subordinada afecta al significado global de toda la oración principal.'
}
]);
