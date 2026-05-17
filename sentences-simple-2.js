globalThis.SENTENCES_EXTRA = (globalThis.SENTENCES_EXTRA || []).concat([
  {
    id: 'c09', nivel: 'avanzado',
    oracion: 'Juan estudia matemáticas y María lee una novela.',
    tipo: 'Oración compuesta coordinada copulativa',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Juan estudia matemáticas', hijos: [
        { funcion: 'SUJETO', texto: 'Juan', hijos: [
          { funcion: 'N', texto: 'Juan' },
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'estudia matemáticas', hijos: [
          { funcion: 'NV', texto: 'estudia' },
          { funcion: 'CD', texto: 'matemáticas', hijos: [
            { funcion: 'N', texto: 'matemáticas' },
          ]},
        ]},
      ]},
      { funcion: 'Nx', texto: 'y' },
      { funcion: 'Coordinada', texto: 'María lee una novela', hijos: [
        { funcion: 'SUJETO', texto: 'María', hijos: [
          { funcion: 'N', texto: 'María' },
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'lee una novela', hijos: [
          { funcion: 'NV', texto: 'lee' },
          { funcion: 'CD', texto: 'una novela', hijos: [
            { funcion: 'Det', texto: 'una' },
            { funcion: 'N', texto: 'novela' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Oración compuesta por coordinación copulativa unida por el nexo "y", que suma información. Cada proposición tiene su propio sujeto léxico y su propio predicado, y ninguna depende sintácticamente de la otra (mismo rango). Ambas podrían funcionar como oraciones simples por separado.',
  },
  {
    id: 'c10', nivel: 'avanzado',
    oracion: 'El sol brilla y los pájaros cantan.',
    tipo: 'Oración compuesta coordinada copulativa',
    analisis: [
      { funcion: 'Prop. principal', texto: 'El sol brilla', hijos: [
        { funcion: 'SUJETO', texto: 'El sol', hijos: [
          { funcion: 'Det', texto: 'El' },
          { funcion: 'N', texto: 'sol' },
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'brilla', hijos: [
          { funcion: 'NV', texto: 'brilla' },
        ]},
      ]},
      { funcion: 'Nx', texto: 'y' },
      { funcion: 'Coordinada', texto: 'los pájaros cantan', hijos: [
        { funcion: 'SUJETO', texto: 'los pájaros', hijos: [
          { funcion: 'Det', texto: 'los' },
          { funcion: 'N', texto: 'pájaros' },
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'cantan', hijos: [
          { funcion: 'NV', texto: 'cantan' },
        ]},
      ]},
    ],
    explicacion: 'Coordinación copulativa con la conjunción "y", que enlaza dos hechos simultáneos. Ambas proposiciones son independientes y tienen predicado verbal con verbo intransitivo (sin CD). Pista: si se sustituye "y" por un punto, las dos oraciones siguen siendo gramaticales.',
  },
  {
    id: 'c11', nivel: 'avanzado',
    oracion: 'Vienes al cine o te quedas en casa.',
    tipo: 'Oración compuesta coordinada disyuntiva',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Vienes al cine', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Vienes al cine', hijos: [
          { funcion: 'NV', texto: 'Vienes' },
          { funcion: 'CCL', texto: 'al cine', hijos: [
            { funcion: 'Enl', texto: 'a' },
            { funcion: 'Término', texto: 'el cine', hijos: [
              { funcion: 'Det', texto: 'el' },
              { funcion: 'N', texto: 'cine' },
            ]},
          ]},
        ]},
      ]},
      { funcion: 'Nx', texto: 'o' },
      { funcion: 'Coordinada', texto: 'te quedas en casa', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
        { funcion: 'PREDICADO VERBAL', texto: 'te quedas en casa', hijos: [
          { funcion: 'NV', texto: 'te quedas' },
          { funcion: 'CCL', texto: 'en casa', hijos: [
            { funcion: 'Enl', texto: 'en' },
            { funcion: 'Término', texto: 'casa', hijos: [
              { funcion: 'N', texto: 'casa' },
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Coordinación disyuntiva con el nexo "o", que presenta dos opciones excluyentes. Ambos sujetos son elípticos ("tú"), deducibles por la desinencia verbal. "Quedarse" es un verbo pronominal: el pronombre "te" forma parte del lexema verbal, no es CD ni CI.',
  },
  {
    id: 'c12', nivel: 'avanzado',
    oracion: 'Salí pronto de casa, pero llegué tarde.',
    tipo: 'Oración compuesta coordinada adversativa',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Salí pronto de casa', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Salí pronto de casa', hijos: [
          { funcion: 'NV', texto: 'Salí' },
          { funcion: 'CCT', texto: 'pronto', hijos: [
            { funcion: 'Adv', texto: 'pronto' },
          ]},
          { funcion: 'CCL', texto: 'de casa', hijos: [
            { funcion: 'Enl', texto: 'de' },
            { funcion: 'Término', texto: 'casa', hijos: [
              { funcion: 'N', texto: 'casa' },
            ]},
          ]},
        ]},
      ]},
      { funcion: 'Nx', texto: 'pero' },
      { funcion: 'Coordinada', texto: 'llegué tarde', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'llegué tarde', hijos: [
          { funcion: 'NV', texto: 'llegué' },
          { funcion: 'CCT', texto: 'tarde', hijos: [
            { funcion: 'Adv', texto: 'tarde' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Coordinación adversativa con el nexo "pero", que contrapone dos ideas: la segunda restringe lo dicho en la primera. Ambos sujetos son elípticos ("yo"). Es adversativa restrictiva (no exclusiva): la segunda matiza pero no anula la primera.',
  },
  {
    id: 's23', nivel: 'avanzado',
    oracion: 'Mi profesor dijo que el examen sería difícil.',
    tipo: 'Oración compuesta subordinada sustantiva de CD',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Mi profesor dijo que el examen sería difícil', hijos: [
        { funcion: 'SUJETO', texto: 'Mi profesor', hijos: [
          { funcion: 'Det', texto: 'Mi' },
          { funcion: 'N', texto: 'profesor' },
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'dijo que el examen sería difícil', hijos: [
          { funcion: 'NV', texto: 'dijo' },
          { funcion: 'CD', texto: 'que el examen sería difícil', hijos: [
            { funcion: 'Subord. sustantiva', texto: 'que el examen sería difícil', hijos: [
              { funcion: 'Nx', texto: 'que' },
              { funcion: 'SUJETO', texto: 'el examen', hijos: [
                { funcion: 'Det', texto: 'el' },
                { funcion: 'N', texto: 'examen' },
              ]},
              { funcion: 'PREDICADO NOMINAL', texto: 'sería difícil', hijos: [
                { funcion: 'V. copulativo', texto: 'sería' },
                { funcion: 'Atrib', texto: 'difícil', hijos: [
                  { funcion: 'Adj', texto: 'difícil' },
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada sustantiva con función de CD del verbo "dijo" (sustituible por "lo": "Mi profesor lo dijo"). El nexo "que" es conjunción completiva, no relativo (no tiene antecedente). La subordinada tiene a su vez predicado nominal con el verbo copulativo "sería" y el atributo "difícil".',
  },
  {
    id: 's24', nivel: 'avanzado',
    oracion: 'Espero que vengas a mi fiesta.',
    tipo: 'Oración compuesta subordinada sustantiva de CD',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Espero que vengas a mi fiesta', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Espero que vengas a mi fiesta', hijos: [
          { funcion: 'NV', texto: 'Espero' },
          { funcion: 'CD', texto: 'que vengas a mi fiesta', hijos: [
            { funcion: 'Subord. sustantiva', texto: 'que vengas a mi fiesta', hijos: [
              { funcion: 'Nx', texto: 'que' },
              { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
              { funcion: 'PREDICADO VERBAL', texto: 'vengas a mi fiesta', hijos: [
                { funcion: 'NV', texto: 'vengas' },
                { funcion: 'CCL', texto: 'a mi fiesta', hijos: [
                  { funcion: 'Enl', texto: 'a' },
                  { funcion: 'Término', texto: 'mi fiesta', hijos: [
                    { funcion: 'Det', texto: 'mi' },
                    { funcion: 'N', texto: 'fiesta' },
                  ]},
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada sustantiva con función de CD del verbo "espero" (sustituible por "lo": "Lo espero"). El sujeto de la principal es elíptico ("yo") y el de la subordinada también ("tú"), recuperables por las desinencias verbales. El nexo "que" es conjunción completiva.',
  },
  {
    id: 's25', nivel: 'avanzado',
    oracion: 'Me alegra que hayas aprobado el examen.',
    tipo: 'Oración compuesta subordinada sustantiva de sujeto',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Me alegra que hayas aprobado el examen', hijos: [
        { funcion: 'SUJETO', texto: 'que hayas aprobado el examen', hijos: [
          { funcion: 'Subord. sustantiva', texto: 'que hayas aprobado el examen', hijos: [
            { funcion: 'Nx', texto: 'que' },
            { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
            { funcion: 'PREDICADO VERBAL', texto: 'hayas aprobado el examen', hijos: [
              { funcion: 'NV', texto: 'hayas aprobado' },
              { funcion: 'CD', texto: 'el examen', hijos: [
                { funcion: 'Det', texto: 'el' },
                { funcion: 'N', texto: 'examen' },
              ]},
            ]},
          ]},
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'Me alegra', hijos: [
          { funcion: 'CI', texto: 'Me', hijos: [
            { funcion: 'Pron', texto: 'Me' },
          ]},
          { funcion: 'NV', texto: 'alegra' },
        ]},
      ]},
    ],
    explicacion: 'Subordinada sustantiva con función de sujeto del verbo "alegra". Prueba: concuerda en número con el verbo y se puede sustituir por "eso/ello" ("eso me alegra"). "Alegrar" es un verbo psicológico: lleva CI ("me", la persona afectada) y un sujeto que expresa la causa de la emoción.',
  },
  {
    id: 's26', nivel: 'avanzado',
    oracion: 'Confío en que llegarás a tiempo.',
    tipo: 'Oración compuesta subordinada sustantiva de CRég',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Confío en que llegarás a tiempo', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Confío en que llegarás a tiempo', hijos: [
          { funcion: 'NV', texto: 'Confío' },
          { funcion: 'CRég', texto: 'en que llegarás a tiempo', hijos: [
            { funcion: 'Enl', texto: 'en' },
            { funcion: 'Término', texto: 'que llegarás a tiempo', hijos: [
              { funcion: 'Subord. sustantiva', texto: 'que llegarás a tiempo', hijos: [
                { funcion: 'Nx', texto: 'que' },
                { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
                { funcion: 'PREDICADO VERBAL', texto: 'llegarás a tiempo', hijos: [
                  { funcion: 'NV', texto: 'llegarás' },
                  { funcion: 'CCT', texto: 'a tiempo', hijos: [
                    { funcion: 'Enl', texto: 'a' },
                    { funcion: 'Término', texto: 'tiempo', hijos: [
                      { funcion: 'N', texto: 'tiempo' },
                    ]},
                  ]},
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada sustantiva con función de CRég del verbo "confiar en". La preposición "en" está regida por el verbo, no es CCL. Sustitución típica: "Confío en eso/en ello". El sujeto de la principal y el de la subordinada son distintos y ambos elípticos.',
  },
  {
    id: 's27', nivel: 'avanzado',
    oracion: 'Mi deseo es que todos seamos felices.',
    tipo: 'Oración compuesta subordinada sustantiva de atributo',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Mi deseo es que todos seamos felices', hijos: [
        { funcion: 'SUJETO', texto: 'Mi deseo', hijos: [
          { funcion: 'Det', texto: 'Mi' },
          { funcion: 'N', texto: 'deseo' },
        ]},
        { funcion: 'PREDICADO NOMINAL', texto: 'es que todos seamos felices', hijos: [
          { funcion: 'V. copulativo', texto: 'es' },
          { funcion: 'Atrib', texto: 'que todos seamos felices', hijos: [
            { funcion: 'Subord. sustantiva', texto: 'que todos seamos felices', hijos: [
              { funcion: 'Nx', texto: 'que' },
              { funcion: 'SUJETO', texto: 'todos', hijos: [
                { funcion: 'Pron', texto: 'todos' },
              ]},
              { funcion: 'PREDICADO NOMINAL', texto: 'seamos felices', hijos: [
                { funcion: 'V. copulativo', texto: 'seamos' },
                { funcion: 'Atrib', texto: 'felices', hijos: [
                  { funcion: 'Adj', texto: 'felices' },
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada sustantiva con función de atributo del verbo copulativo "es". Sustitución por el pronombre "lo": "Mi deseo lo es". Tanto la principal como la subordinada son oraciones atributivas (predicado nominal con verbo "ser" + atributo).',
  },
  {
    id: 's28', nivel: 'avanzado',
    oracion: 'El alumno que estudia mucho aprueba siempre.',
    tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
    analisis: [
      { funcion: 'Prop. principal', texto: 'El alumno que estudia mucho aprueba siempre', hijos: [
        { funcion: 'SUJETO', texto: 'El alumno que estudia mucho', hijos: [
          { funcion: 'Det', texto: 'El' },
          { funcion: 'N', texto: 'alumno' },
          { funcion: 'Subord. adjetiva', texto: 'que estudia mucho', hijos: [
            { funcion: 'Rel', texto: 'que' },
            { funcion: 'PREDICADO VERBAL', texto: 'estudia mucho', hijos: [
              { funcion: 'NV', texto: 'estudia' },
              { funcion: 'CCM', texto: 'mucho', hijos: [
                { funcion: 'Adv', texto: 'mucho' },
              ]},
            ]},
          ]},
        ]},
        { funcion: 'PREDICADO VERBAL', texto: 'aprueba siempre', hijos: [
          { funcion: 'NV', texto: 'aprueba' },
          { funcion: 'CCT', texto: 'siempre', hijos: [
            { funcion: 'Adv', texto: 'siempre' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adjetiva (de relativo) que modifica al nombre "alumno" (su antecedente). NOTA: el relativo "que" funciona como sujeto del verbo "estudia" dentro de la subordinada (equivale a "el cual estudia"). Toda la adjetiva actúa como CN del antecedente y se puede sustituir por un adjetivo: "El alumno estudioso aprueba siempre".',
  },
  {
    id: 's29', nivel: 'avanzado',
    oracion: 'El libro que compré ayer es muy interesante.',
    tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
    analisis: [
      { funcion: 'Prop. principal', texto: 'El libro que compré ayer es muy interesante', hijos: [
        { funcion: 'SUJETO', texto: 'El libro que compré ayer', hijos: [
          { funcion: 'Det', texto: 'El' },
          { funcion: 'N', texto: 'libro' },
          { funcion: 'Subord. adjetiva', texto: 'que compré ayer', hijos: [
            { funcion: 'Rel', texto: 'que' },
            { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
            { funcion: 'PREDICADO VERBAL', texto: 'compré ayer', hijos: [
              { funcion: 'NV', texto: 'compré' },
              { funcion: 'CCT', texto: 'ayer', hijos: [
                { funcion: 'Adv', texto: 'ayer' },
              ]},
            ]},
          ]},
        ]},
        { funcion: 'PREDICADO NOMINAL', texto: 'es muy interesante', hijos: [
          { funcion: 'V. copulativo', texto: 'es' },
          { funcion: 'Atrib', texto: 'muy interesante', hijos: [
            { funcion: 'Adv', texto: 'muy' },
            { funcion: 'Adj', texto: 'interesante' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adjetiva de relativo que modifica al nombre "libro" (antecedente). NOTA: el relativo "que" funciona como CD del verbo "compré" dentro de la subordinada (equivale a "el cual compré ayer"). El sujeto de la subordinada es elíptico ("yo"). La principal es atributiva con predicado nominal.',
  },
  {
    id: 's30', nivel: 'avanzado',
    oracion: 'Visité la ciudad donde nació mi abuela.',
    tipo: 'Oración compuesta subordinada adjetiva (de relativo)',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Visité la ciudad donde nació mi abuela', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Visité la ciudad donde nació mi abuela', hijos: [
          { funcion: 'NV', texto: 'Visité' },
          { funcion: 'CD', texto: 'la ciudad donde nació mi abuela', hijos: [
            { funcion: 'Det', texto: 'la' },
            { funcion: 'N', texto: 'ciudad' },
            { funcion: 'Subord. adjetiva', texto: 'donde nació mi abuela', hijos: [
              { funcion: 'Rel', texto: 'donde' },
              { funcion: 'SUJETO', texto: 'mi abuela', hijos: [
                { funcion: 'Det', texto: 'mi' },
                { funcion: 'N', texto: 'abuela' },
              ]},
              { funcion: 'PREDICADO VERBAL', texto: 'nació', hijos: [
                { funcion: 'NV', texto: 'nació' },
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adjetiva de relativo introducida por el adverbio relativo "donde", cuyo antecedente es "ciudad". NOTA: "donde" funciona como CCL del verbo "nació" dentro de la subordinada (equivale a "en la cual nació"). Toda la adjetiva modifica al nombre "ciudad" dentro del SN que es CD del verbo "Visité".',
  },
  {
    id: 's31', nivel: 'avanzado',
    oracion: 'Volví a casa porque llovía mucho.',
    tipo: 'Oración compuesta subordinada adverbial causal',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Volví a casa porque llovía mucho', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Volví a casa porque llovía mucho', hijos: [
          { funcion: 'NV', texto: 'Volví' },
          { funcion: 'CCL', texto: 'a casa', hijos: [
            { funcion: 'Enl', texto: 'a' },
            { funcion: 'Término', texto: 'casa', hijos: [
              { funcion: 'N', texto: 'casa' },
            ]},
          ]},
          { funcion: 'CCC', texto: 'porque llovía mucho', hijos: [
            { funcion: 'Subord. adverbial', texto: 'porque llovía mucho', hijos: [
              { funcion: 'Nx', texto: 'porque' },
              { funcion: 'SUJETO', texto: 'Ø (impersonal)' },
              { funcion: 'PREDICADO VERBAL', texto: 'llovía mucho', hijos: [
                { funcion: 'NV', texto: 'llovía' },
                { funcion: 'CCM', texto: 'mucho', hijos: [
                  { funcion: 'Adv', texto: 'mucho' },
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adverbial causal con el nexo "porque", que funciona como CC de Causa del verbo "Volví": expresa el motivo de la acción principal. Sustitución por "por eso/por ello". "Llover" es un verbo de naturaleza impersonal: no admite sujeto léxico, se conjuga siempre en 3ª persona del singular.',
  },
  {
    id: 's32', nivel: 'avanzado',
    oracion: 'Te llamo para que vengas pronto.',
    tipo: 'Oración compuesta subordinada adverbial final',
    analisis: [
      { funcion: 'Prop. principal', texto: 'Te llamo para que vengas pronto', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
        { funcion: 'PREDICADO VERBAL', texto: 'Te llamo para que vengas pronto', hijos: [
          { funcion: 'CD', texto: 'Te', hijos: [
            { funcion: 'Pron', texto: 'Te' },
          ]},
          { funcion: 'NV', texto: 'llamo' },
          { funcion: 'CCF', texto: 'para que vengas pronto', hijos: [
            { funcion: 'Subord. adverbial', texto: 'para que vengas pronto', hijos: [
              { funcion: 'Nx', texto: 'para que' },
              { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
              { funcion: 'PREDICADO VERBAL', texto: 'vengas pronto', hijos: [
                { funcion: 'NV', texto: 'vengas' },
                { funcion: 'CCT', texto: 'pronto', hijos: [
                  { funcion: 'Adv', texto: 'pronto' },
                ]},
              ]},
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adverbial final introducida por la locución conjuntiva "para que", que funciona como CC de Finalidad del verbo "llamo": expresa el propósito de la acción principal. Sustitución por "para eso/con esa finalidad". Como el sujeto de la principal ("yo") es distinto del de la subordinada ("tú"), se emplea "para que + subjuntivo" y no "para + infinitivo".',
  },
  {
    id: 's33', nivel: 'avanzado',
    oracion: 'Si estudias mucho, aprobarás el examen.',
    tipo: 'Oración compuesta subordinada adverbial condicional',
    analisis: [
      { funcion: 'Subord. adverbial', texto: 'Si estudias mucho', hijos: [
        { funcion: 'Nx', texto: 'Si' },
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
        { funcion: 'PREDICADO VERBAL', texto: 'estudias mucho', hijos: [
          { funcion: 'NV', texto: 'estudias' },
          { funcion: 'CCM', texto: 'mucho', hijos: [
            { funcion: 'Adv', texto: 'mucho' },
          ]},
        ]},
      ]},
      { funcion: 'Prop. principal', texto: 'aprobarás el examen', hijos: [
        { funcion: 'SUJETO', texto: 'Ø (elíptico: "tú")' },
        { funcion: 'PREDICADO VERBAL', texto: 'aprobarás el examen', hijos: [
          { funcion: 'NV', texto: 'aprobarás' },
          { funcion: 'CD', texto: 'el examen', hijos: [
            { funcion: 'Det', texto: 'el' },
            { funcion: 'N', texto: 'examen' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Subordinada adverbial condicional introducida por el nexo "si": la prótasis (subordinada) expresa la condición y la apódosis (principal) expresa la consecuencia. Es una adverbial impropia: no funciona como CC de un verbo concreto, sino que afecta al conjunto de la oración principal, por eso aparece como hija directa de la oración compuesta.',
  },
]);