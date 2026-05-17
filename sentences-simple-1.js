globalThis.SENTENCES_EXTRA = (globalThis.SENTENCES_EXTRA || []).concat([
  {
    id: 'p06', nivel: 'principiante',
    oracion: 'Mi hermano lee un libro interesante.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mi hermano', hijos: [
        { funcion: 'Det', texto: 'Mi' },
        { funcion: 'N', texto: 'hermano' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'lee un libro interesante', hijos: [
        { funcion: 'NV', texto: 'lee' },
        { funcion: 'CD', texto: 'un libro interesante', hijos: [
          { funcion: 'Det', texto: 'un' },
          { funcion: 'N', texto: 'libro' },
          { funcion: 'Adj', texto: 'interesante' },
        ]},
      ]},
    ],
    explicacion: '"Un libro interesante" es CD: se sustituye por "lo" → "Mi hermano lo lee". El adjetivo "interesante" modifica al núcleo "libro" dentro del SN.',
  },
  {
    id: 'p07', nivel: 'principiante',
    oracion: 'Los niños juegan en el parque.',
    tipo: 'Oración predicativa activa intransitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Los niños', hijos: [
        { funcion: 'Det', texto: 'Los' },
        { funcion: 'N', texto: 'niños' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'juegan en el parque', hijos: [
        { funcion: 'NV', texto: 'juegan' },
        { funcion: 'CCL', texto: 'en el parque', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'el parque', hijos: [
            { funcion: 'Det', texto: 'el' },
            { funcion: 'N', texto: 'parque' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"En el parque" responde a "¿dónde?" → CCL. Como sintagma preposicional, se desglosa en enlace ("en") y término ("el parque").',
  },
  {
    id: 'p08', nivel: 'principiante',
    oracion: 'La profesora explicó la lección.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'La profesora', hijos: [
        { funcion: 'Det', texto: 'La' },
        { funcion: 'N', texto: 'profesora' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'explicó la lección', hijos: [
        { funcion: 'NV', texto: 'explicó' },
        { funcion: 'CD', texto: 'la lección', hijos: [
          { funcion: 'Det', texto: 'la' },
          { funcion: 'N', texto: 'lección' },
        ]},
      ]},
    ],
    explicacion: '"La lección" es CD: se sustituye por "la" → "La profesora la explicó". El sujeto concuerda en singular con el verbo.',
  },
  {
    id: 'p09', nivel: 'principiante',
    oracion: 'Mi madre prepara la cena.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mi madre', hijos: [
        { funcion: 'Det', texto: 'Mi' },
        { funcion: 'N', texto: 'madre' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'prepara la cena', hijos: [
        { funcion: 'NV', texto: 'prepara' },
        { funcion: 'CD', texto: 'la cena', hijos: [
          { funcion: 'Det', texto: 'la' },
          { funcion: 'N', texto: 'cena' },
        ]},
      ]},
    ],
    explicacion: '"La cena" es CD: se sustituye por "la" → "Mi madre la prepara". Verbo transitivo con un único complemento.',
  },
  {
    id: 'p10', nivel: 'principiante',
    oracion: 'El perro corre por el jardín.',
    tipo: 'Oración predicativa activa intransitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'El perro', hijos: [
        { funcion: 'Det', texto: 'El' },
        { funcion: 'N', texto: 'perro' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'corre por el jardín', hijos: [
        { funcion: 'NV', texto: 'corre' },
        { funcion: 'CCL', texto: 'por el jardín', hijos: [
          { funcion: 'Enl', texto: 'por' },
          { funcion: 'Término', texto: 'el jardín', hijos: [
            { funcion: 'Det', texto: 'el' },
            { funcion: 'N', texto: 'jardín' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Por el jardín" responde a "¿por dónde?" → CCL. El verbo "correr" es intransitivo: no admite CD.',
  },
  {
    id: 'p11', nivel: 'principiante',
    oracion: 'Aquel chico escribe poemas.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Aquel chico', hijos: [
        { funcion: 'Det', texto: 'Aquel' },
        { funcion: 'N', texto: 'chico' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'escribe poemas', hijos: [
        { funcion: 'NV', texto: 'escribe' },
        { funcion: 'CD', texto: 'poemas', hijos: [
          { funcion: 'N', texto: 'poemas' },
        ]},
      ]},
    ],
    explicacion: '"Poemas" es CD sin determinante: se sustituye por "los" → "Aquel chico los escribe". "Aquel" es un determinante demostrativo.',
  },
  {
    id: 'p12', nivel: 'principiante',
    oracion: 'Mis amigos viajaron a Italia.',
    tipo: 'Oración predicativa activa intransitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mis amigos', hijos: [
        { funcion: 'Det', texto: 'Mis' },
        { funcion: 'N', texto: 'amigos' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'viajaron a Italia', hijos: [
        { funcion: 'NV', texto: 'viajaron' },
        { funcion: 'CCL', texto: 'a Italia', hijos: [
          { funcion: 'Enl', texto: 'a' },
          { funcion: 'Término', texto: 'Italia', hijos: [
            { funcion: 'N', texto: 'Italia' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"A Italia" responde a "¿a dónde?" → CCL. Aunque empieza por la preposición "a", no es CI porque no designa destinatario.',
  },
  {
    id: 'p13', nivel: 'principiante',
    oracion: 'Ana canta una canción bonita.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ana', hijos: [
        { funcion: 'N', texto: 'Ana' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'canta una canción bonita', hijos: [
        { funcion: 'NV', texto: 'canta' },
        { funcion: 'CD', texto: 'una canción bonita', hijos: [
          { funcion: 'Det', texto: 'una' },
          { funcion: 'N', texto: 'canción' },
          { funcion: 'Adj', texto: 'bonita' },
        ]},
      ]},
    ],
    explicacion: '"Una canción bonita" es CD: se sustituye por "la" → "Ana la canta". El sujeto es un nombre propio que funciona como núcleo del SN sin determinante.',
  },
  {
    id: 'p14', nivel: 'principiante',
    oracion: 'El gato duerme en el sofá.',
    tipo: 'Oración predicativa activa intransitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'El gato', hijos: [
        { funcion: 'Det', texto: 'El' },
        { funcion: 'N', texto: 'gato' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'duerme en el sofá', hijos: [
        { funcion: 'NV', texto: 'duerme' },
        { funcion: 'CCL', texto: 'en el sofá', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'el sofá', hijos: [
            { funcion: 'Det', texto: 'el' },
            { funcion: 'N', texto: 'sofá' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"En el sofá" responde a "¿dónde?" → CCL. "Dormir" es un verbo intransitivo, así que no esperamos CD.',
  },
  {
    id: 'p15', nivel: 'principiante',
    oracion: 'Pedro entregó las llaves a Juan.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Pedro', hijos: [
        { funcion: 'N', texto: 'Pedro' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'entregó las llaves a Juan', hijos: [
        { funcion: 'NV', texto: 'entregó' },
        { funcion: 'CD', texto: 'las llaves', hijos: [
          { funcion: 'Det', texto: 'las' },
          { funcion: 'N', texto: 'llaves' },
        ]},
        { funcion: 'CI', texto: 'a Juan', hijos: [
          { funcion: 'Enl', texto: 'a' },
          { funcion: 'Término', texto: 'Juan', hijos: [
            { funcion: 'N', texto: 'Juan' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Las llaves" es CD (→ "las entregó"). "A Juan" es CI: indica el destinatario y se sustituye por "le" (→ "le entregó las llaves").',
  },
  {
    id: 'i06', nivel: 'intermedio',
    oracion: 'El profesor nos explicó la teoría con mucha paciencia.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'El profesor', hijos: [
        { funcion: 'Det', texto: 'El' },
        { funcion: 'N', texto: 'profesor' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'nos explicó la teoría con mucha paciencia', hijos: [
        { funcion: 'CI', texto: 'nos', hijos: [
          { funcion: 'Pron', texto: 'nos' },
        ]},
        { funcion: 'NV', texto: 'explicó' },
        { funcion: 'CD', texto: 'la teoría', hijos: [
          { funcion: 'Det', texto: 'la' },
          { funcion: 'N', texto: 'teoría' },
        ]},
        { funcion: 'CCM', texto: 'con mucha paciencia', hijos: [
          { funcion: 'Enl', texto: 'con' },
          { funcion: 'Término', texto: 'mucha paciencia', hijos: [
            { funcion: 'Det', texto: 'mucha' },
            { funcion: 'N', texto: 'paciencia' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Nos" es un pronombre átono que funciona como CI (→ "explicó la teoría a nosotros"). "La teoría" es CD (→ "la explicó") y "con mucha paciencia" es CCM (responde a "¿cómo?").',
  },
  {
    id: 'i07', nivel: 'intermedio',
    oracion: 'Compraron una casa nueva en el centro.',
    tipo: 'Oración predicativa activa transitiva con sujeto elíptico',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (elíptico: "ellos/ellas")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Compraron una casa nueva en el centro', hijos: [
        { funcion: 'NV', texto: 'Compraron' },
        { funcion: 'CD', texto: 'una casa nueva', hijos: [
          { funcion: 'Det', texto: 'una' },
          { funcion: 'N', texto: 'casa' },
          { funcion: 'Adj', texto: 'nueva' },
        ]},
        { funcion: 'CCL', texto: 'en el centro', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'el centro', hijos: [
            { funcion: 'Det', texto: 'el' },
            { funcion: 'N', texto: 'centro' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'El sujeto es elíptico ("ellos/ellas"), recuperable por la desinencia verbal -aron. "Una casa nueva" es CD (→ "la compraron") y "en el centro" es CCL.',
  },
  {
    id: 'i08', nivel: 'intermedio',
    oracion: 'Le regalé un libro de aventuras.',
    tipo: 'Oración predicativa activa transitiva con sujeto elíptico',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (elíptico: "yo")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Le regalé un libro de aventuras', hijos: [
        { funcion: 'CI', texto: 'Le', hijos: [
          { funcion: 'Pron', texto: 'Le' },
        ]},
        { funcion: 'NV', texto: 'regalé' },
        { funcion: 'CD', texto: 'un libro de aventuras', hijos: [
          { funcion: 'Det', texto: 'un' },
          { funcion: 'N', texto: 'libro' },
          { funcion: 'CN', texto: 'de aventuras', hijos: [
            { funcion: 'Enl', texto: 'de' },
            { funcion: 'Término', texto: 'aventuras', hijos: [
              { funcion: 'N', texto: 'aventuras' },
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: '"Le" es pronombre átono con función de CI. "Un libro de aventuras" es CD (→ "se lo regalé"), y dentro de ese SN, "de aventuras" es CN: complementa al sustantivo "libro".',
  },
  {
    id: 'i09', nivel: 'intermedio',
    oracion: 'Mis padres confían en mi criterio.',
    tipo: 'Oración predicativa activa con complemento de régimen',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mis padres', hijos: [
        { funcion: 'Det', texto: 'Mis' },
        { funcion: 'N', texto: 'padres' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'confían en mi criterio', hijos: [
        { funcion: 'NV', texto: 'confían' },
        { funcion: 'CRég', texto: 'en mi criterio', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'mi criterio', hijos: [
            { funcion: 'Det', texto: 'mi' },
            { funcion: 'N', texto: 'criterio' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'El verbo "confiar" exige la preposición "en", que introduce un CRég, no un CCL. La sustitución típica de CD/CI falla: no puede decirse *"lo confían" ni *"le confían".',
  },
  {
    id: 'i10', nivel: 'intermedio',
    oracion: 'La directora del colegio convocó una reunión urgente.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'La directora del colegio', hijos: [
        { funcion: 'Det', texto: 'La' },
        { funcion: 'N', texto: 'directora' },
        { funcion: 'CN', texto: 'del colegio', hijos: [
          { funcion: 'Enl', texto: 'del' },
          { funcion: 'Término', texto: 'colegio', hijos: [
            { funcion: 'N', texto: 'colegio' },
          ]},
        ]},
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'convocó una reunión urgente', hijos: [
        { funcion: 'NV', texto: 'convocó' },
        { funcion: 'CD', texto: 'una reunión urgente', hijos: [
          { funcion: 'Det', texto: 'una' },
          { funcion: 'N', texto: 'reunión' },
          { funcion: 'Adj', texto: 'urgente' },
        ]},
      ]},
    ],
    explicacion: '"Del colegio" es CN dentro del sujeto: complementa al núcleo "directora". La contracción "del" se mantiene como un único enlace. "Una reunión urgente" es CD (→ "la convocó").',
  },
  {
    id: 'i11', nivel: 'intermedio',
    oracion: 'Los estudiantes recordaron el examen ayer.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'Los estudiantes', hijos: [
        { funcion: 'Det', texto: 'Los' },
        { funcion: 'N', texto: 'estudiantes' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'recordaron el examen ayer', hijos: [
        { funcion: 'NV', texto: 'recordaron' },
        { funcion: 'CD', texto: 'el examen', hijos: [
          { funcion: 'Det', texto: 'el' },
          { funcion: 'N', texto: 'examen' },
        ]},
        { funcion: 'CCT', texto: 'ayer', hijos: [
          { funcion: 'Adv', texto: 'ayer' },
        ]},
      ]},
    ],
    explicacion: '"El examen" es CD (→ "lo recordaron"). "Ayer" es un adverbio que funciona directamente como CCT: responde a "¿cuándo?".',
  },
  {
    id: 'i12', nivel: 'intermedio',
    oracion: 'Nos escribió una carta desde París.',
    tipo: 'Oración predicativa activa transitiva con sujeto elíptico',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (elíptico: "él/ella")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Nos escribió una carta desde París', hijos: [
        { funcion: 'CI', texto: 'Nos', hijos: [
          { funcion: 'Pron', texto: 'Nos' },
        ]},
        { funcion: 'NV', texto: 'escribió' },
        { funcion: 'CD', texto: 'una carta', hijos: [
          { funcion: 'Det', texto: 'una' },
          { funcion: 'N', texto: 'carta' },
        ]},
        { funcion: 'CCL', texto: 'desde París', hijos: [
          { funcion: 'Enl', texto: 'desde' },
          { funcion: 'Término', texto: 'París', hijos: [
            { funcion: 'N', texto: 'París' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Nos" es CI (pronombre átono que indica destinatario). "Una carta" es CD (→ "nos la escribió"). "Desde París" es CCL: indica el lugar de origen.',
  },
  {
    id: 'i13', nivel: 'intermedio',
    oracion: 'El médico atendió rápidamente a los heridos.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'El médico', hijos: [
        { funcion: 'Det', texto: 'El' },
        { funcion: 'N', texto: 'médico' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'atendió rápidamente a los heridos', hijos: [
        { funcion: 'NV', texto: 'atendió' },
        { funcion: 'CCM', texto: 'rápidamente', hijos: [
          { funcion: 'Adv', texto: 'rápidamente' },
        ]},
        { funcion: 'CD', texto: 'a los heridos', hijos: [
          { funcion: 'Enl', texto: 'a' },
          { funcion: 'Término', texto: 'los heridos', hijos: [
            { funcion: 'Det', texto: 'los' },
            { funcion: 'N', texto: 'heridos' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"A los heridos" es CD de persona, por eso lleva la preposición "a"; se sustituye por "los" (→ "los atendió"). "Rápidamente" es un adverbio que funciona como CCM.',
  },
  {
    id: 'i14', nivel: 'intermedio',
    oracion: 'Hablamos de tus problemas con tranquilidad.',
    tipo: 'Oración predicativa activa con complemento de régimen',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (elíptico: "nosotros")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Hablamos de tus problemas con tranquilidad', hijos: [
        { funcion: 'NV', texto: 'Hablamos' },
        { funcion: 'CRég', texto: 'de tus problemas', hijos: [
          { funcion: 'Enl', texto: 'de' },
          { funcion: 'Término', texto: 'tus problemas', hijos: [
            { funcion: 'Det', texto: 'tus' },
            { funcion: 'N', texto: 'problemas' },
          ]},
        ]},
        { funcion: 'CCM', texto: 'con tranquilidad', hijos: [
          { funcion: 'Enl', texto: 'con' },
          { funcion: 'Término', texto: 'tranquilidad', hijos: [
            { funcion: 'N', texto: 'tranquilidad' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'El verbo "hablar" rige la preposición "de": "de tus problemas" es CRég. "Con tranquilidad" responde a "¿cómo?" → CCM. El sujeto es elíptico ("nosotros").',
  },
  {
    id: 'i15', nivel: 'intermedio',
    oracion: 'La hermana de Marta vendió su moto.',
    tipo: 'Oración predicativa activa transitiva',
    analisis: [
      { funcion: 'SUJETO', texto: 'La hermana de Marta', hijos: [
        { funcion: 'Det', texto: 'La' },
        { funcion: 'N', texto: 'hermana' },
        { funcion: 'CN', texto: 'de Marta', hijos: [
          { funcion: 'Enl', texto: 'de' },
          { funcion: 'Término', texto: 'Marta', hijos: [
            { funcion: 'N', texto: 'Marta' },
          ]},
        ]},
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'vendió su moto', hijos: [
        { funcion: 'NV', texto: 'vendió' },
        { funcion: 'CD', texto: 'su moto', hijos: [
          { funcion: 'Det', texto: 'su' },
          { funcion: 'N', texto: 'moto' },
        ]},
      ]},
    ],
    explicacion: 'Dentro del sujeto, "de Marta" es CN que modifica al núcleo "hermana". "Su moto" es CD (→ "la vendió"); "su" es un determinante posesivo.',
  },
  {
    id: 'a06', nivel: 'avanzado',
    oracion: 'El cuadro fue restaurado por un experto italiano.',
    tipo: 'Oración predicativa pasiva perifrástica',
    analisis: [
      { funcion: 'SUJETO (paciente)', texto: 'El cuadro', hijos: [
        { funcion: 'Det', texto: 'El' },
        { funcion: 'N', texto: 'cuadro' },
      ]},
      { funcion: 'PREDICADO VERBAL (pasivo)', texto: 'fue restaurado por un experto italiano', hijos: [
        { funcion: 'NV (pasiva perifrástica)', texto: 'fue restaurado' },
        { funcion: 'CAg', texto: 'por un experto italiano', hijos: [
          { funcion: 'Enl', texto: 'por' },
          { funcion: 'Término', texto: 'un experto italiano', hijos: [
            { funcion: 'Det', texto: 'un' },
            { funcion: 'N', texto: 'experto' },
            { funcion: 'Adj', texto: 'italiano' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Pasiva perifrástica formada por "ser + participio". "El cuadro" es sujeto paciente (no realiza la acción, la recibe). "Por un experto italiano" es CAg: corresponde al sujeto agente de la versión activa.',
  },
  {
    id: 'a07', nivel: 'avanzado',
    oracion: 'La novela fue publicada por una editorial famosa.',
    tipo: 'Oración predicativa pasiva perifrástica',
    analisis: [
      { funcion: 'SUJETO (paciente)', texto: 'La novela', hijos: [
        { funcion: 'Det', texto: 'La' },
        { funcion: 'N', texto: 'novela' },
      ]},
      { funcion: 'PREDICADO VERBAL (pasivo)', texto: 'fue publicada por una editorial famosa', hijos: [
        { funcion: 'NV (pasiva perifrástica)', texto: 'fue publicada' },
        { funcion: 'CAg', texto: 'por una editorial famosa', hijos: [
          { funcion: 'Enl', texto: 'por' },
          { funcion: 'Término', texto: 'una editorial famosa', hijos: [
            { funcion: 'Det', texto: 'una' },
            { funcion: 'N', texto: 'editorial' },
            { funcion: 'Adj', texto: 'famosa' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Estructura pasiva: el participio "publicada" concuerda con el sujeto paciente "La novela". En activa sería "Una editorial famosa publicó la novela", donde el CAg pasaría a ser sujeto.',
  },
  {
    id: 'a08', nivel: 'avanzado',
    oracion: 'Los alumnos llegaron cansados al instituto.',
    tipo: 'Oración predicativa activa con complemento predicativo',
    analisis: [
      { funcion: 'SUJETO', texto: 'Los alumnos', hijos: [
        { funcion: 'Det', texto: 'Los' },
        { funcion: 'N', texto: 'alumnos' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'llegaron cansados al instituto', hijos: [
        { funcion: 'NV', texto: 'llegaron' },
        { funcion: 'CPred', texto: 'cansados', hijos: [
          { funcion: 'Adj', texto: 'cansados' },
        ]},
        { funcion: 'CCL', texto: 'al instituto', hijos: [
          { funcion: 'Enl', texto: 'al' },
          { funcion: 'Término', texto: 'instituto', hijos: [
            { funcion: 'N', texto: 'instituto' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Cansados" es CPred del sujeto: concuerda con "los alumnos" en género y número, pero el verbo "llegar" no es copulativo (no forma PN). "Al instituto" es CCL; la contracción "al" se mantiene unida.',
  },
  {
    id: 'a09', nivel: 'avanzado',
    oracion: 'Nombraron a Carlos delegado de la clase.',
    tipo: 'Oración predicativa activa con complemento predicativo del CD',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (elíptico: "ellos")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Nombraron a Carlos delegado de la clase', hijos: [
        { funcion: 'NV', texto: 'Nombraron' },
        { funcion: 'CD', texto: 'a Carlos', hijos: [
          { funcion: 'Enl', texto: 'a' },
          { funcion: 'Término', texto: 'Carlos', hijos: [
            { funcion: 'N', texto: 'Carlos' },
          ]},
        ]},
        { funcion: 'CPred', texto: 'delegado de la clase', hijos: [
          { funcion: 'N', texto: 'delegado' },
          { funcion: 'CN', texto: 'de la clase', hijos: [
            { funcion: 'Enl', texto: 'de' },
            { funcion: 'Término', texto: 'la clase', hijos: [
              { funcion: 'Det', texto: 'la' },
              { funcion: 'N', texto: 'clase' },
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: '"A Carlos" es CD (→ "lo nombraron"). "Delegado de la clase" es CPred referido al CD: expresa el cargo que se le asigna. Dentro del CPred, "de la clase" actúa como CN del núcleo "delegado".',
  },
  {
    id: 'a10', nivel: 'avanzado',
    oracion: 'Mi tío es un médico de gran prestigio.',
    tipo: 'Oración copulativa atributiva (predicado nominal)',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mi tío', hijos: [
        { funcion: 'Det', texto: 'Mi' },
        { funcion: 'N', texto: 'tío' },
      ]},
      { funcion: 'PREDICADO NOMINAL', texto: 'es un médico de gran prestigio', hijos: [
        { funcion: 'V. copulativo', texto: 'es' },
        { funcion: 'Atrib', texto: 'un médico de gran prestigio', hijos: [
          { funcion: 'Det', texto: 'un' },
          { funcion: 'N', texto: 'médico' },
          { funcion: 'CN', texto: 'de gran prestigio', hijos: [
            { funcion: 'Enl', texto: 'de' },
            { funcion: 'Término', texto: 'gran prestigio', hijos: [
              { funcion: 'Adj', texto: 'gran' },
              { funcion: 'N', texto: 'prestigio' },
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: 'Oración copulativa con "ser": "un médico de gran prestigio" es atributo y se sustituye por "lo" (→ "Mi tío lo es"). Dentro del atributo, "de gran prestigio" es CN del núcleo "médico".',
  },
  {
    id: 'a11', nivel: 'avanzado',
    oracion: 'Aquella decisión parecía la mejor opción para todos.',
    tipo: 'Oración copulativa atributiva (predicado nominal)',
    analisis: [
      { funcion: 'SUJETO', texto: 'Aquella decisión', hijos: [
        { funcion: 'Det', texto: 'Aquella' },
        { funcion: 'N', texto: 'decisión' },
      ]},
      { funcion: 'PREDICADO NOMINAL', texto: 'parecía la mejor opción para todos', hijos: [
        { funcion: 'V. copulativo', texto: 'parecía' },
        { funcion: 'Atrib', texto: 'la mejor opción para todos', hijos: [
          { funcion: 'Det', texto: 'la' },
          { funcion: 'Adj', texto: 'mejor' },
          { funcion: 'N', texto: 'opción' },
          { funcion: 'CN', texto: 'para todos', hijos: [
            { funcion: 'Enl', texto: 'para' },
            { funcion: 'Término', texto: 'todos', hijos: [
              { funcion: 'N', texto: 'todos' },
            ]},
          ]},
        ]},
      ]},
    ],
    explicacion: '"Parecer" es un verbo copulativo que forma PN con el atributo "la mejor opción para todos" (→ "lo parecía"). El adjetivo "mejor" modifica al núcleo "opción", y "para todos" es CN que también complementa al sustantivo.',
  },
  {
    id: 'a12', nivel: 'avanzado',
    oracion: 'Hay muchos turistas en la plaza.',
    tipo: 'Oración impersonal con "haber"',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (oración impersonal con "haber")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Hay muchos turistas en la plaza', hijos: [
        { funcion: 'NV', texto: 'Hay' },
        { funcion: 'CD', texto: 'muchos turistas', hijos: [
          { funcion: 'Det', texto: 'muchos' },
          { funcion: 'N', texto: 'turistas' },
        ]},
        { funcion: 'CCL', texto: 'en la plaza', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'la plaza', hijos: [
            { funcion: 'Det', texto: 'la' },
            { funcion: 'N', texto: 'plaza' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Haber" como existencial es impersonal: no admite sujeto, va siempre en 3ª persona del singular. "Muchos turistas" es CD (→ "los hay"), no sujeto, aunque sea plural. "En la plaza" es CCL.',
  },
  {
    id: 'a13', nivel: 'avanzado',
    oracion: 'Se vive bien en esta ciudad.',
    tipo: 'Oración impersonal con "se"',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (oración impersonal con "se")' },
      { funcion: 'PREDICADO VERBAL', texto: 'Se vive bien en esta ciudad', hijos: [
        { funcion: 'Se (marca de impersonalidad)', texto: 'Se' },
        { funcion: 'NV', texto: 'vive' },
        { funcion: 'CCM', texto: 'bien', hijos: [
          { funcion: 'Adv', texto: 'bien' },
        ]},
        { funcion: 'CCL', texto: 'en esta ciudad', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'esta ciudad', hijos: [
            { funcion: 'Det', texto: 'esta' },
            { funcion: 'N', texto: 'ciudad' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Impersonal con "se" + verbo intransitivo en 3ª persona del singular: el "se" no es CD ni CI, solo marca la impersonalidad. "Bien" (Adv) es CCM y "en esta ciudad" es CCL.',
  },
  {
    id: 'a14', nivel: 'avanzado',
    oracion: 'Mi padre se arrepintió de su decisión.',
    tipo: 'Oración predicativa activa con verbo pronominal de régimen',
    analisis: [
      { funcion: 'SUJETO', texto: 'Mi padre', hijos: [
        { funcion: 'Det', texto: 'Mi' },
        { funcion: 'N', texto: 'padre' },
      ]},
      { funcion: 'PREDICADO VERBAL', texto: 'se arrepintió de su decisión', hijos: [
        { funcion: 'Pron (marca pronominal)', texto: 'se' },
        { funcion: 'NV', texto: 'arrepintió' },
        { funcion: 'CRég', texto: 'de su decisión', hijos: [
          { funcion: 'Enl', texto: 'de' },
          { funcion: 'Término', texto: 'su decisión', hijos: [
            { funcion: 'Det', texto: 'su' },
            { funcion: 'N', texto: 'decisión' },
          ]},
        ]},
      ]},
    ],
    explicacion: '"Arrepentirse" es un verbo pronominal: el "se" forma parte del verbo (no es CD ni CI). Además rige la preposición "de", que introduce el CRég "de su decisión".',
  },
  {
    id: 'a15', nivel: 'avanzado',
    oracion: 'Anoche nevó intensamente en la sierra.',
    tipo: 'Oración impersonal meteorológica',
    analisis: [
      { funcion: 'SUJETO', texto: 'Ø (oración impersonal meteorológica)' },
      { funcion: 'PREDICADO VERBAL', texto: 'Anoche nevó intensamente en la sierra', hijos: [
        { funcion: 'CCT', texto: 'Anoche', hijos: [
          { funcion: 'Adv', texto: 'Anoche' },
        ]},
        { funcion: 'NV', texto: 'nevó' },
        { funcion: 'CCM', texto: 'intensamente', hijos: [
          { funcion: 'Adv', texto: 'intensamente' },
        ]},
        { funcion: 'CCL', texto: 'en la sierra', hijos: [
          { funcion: 'Enl', texto: 'en' },
          { funcion: 'Término', texto: 'la sierra', hijos: [
            { funcion: 'Det', texto: 'la' },
            { funcion: 'N', texto: 'sierra' },
          ]},
        ]},
      ]},
    ],
    explicacion: 'Los verbos meteorológicos ("nevar", "llover", "granizar") son impersonales: se usan solo en 3ª persona del singular y no admiten sujeto. "Anoche" es CCT, "intensamente" es CCM y "en la sierra" es CCL.',
  },
]);