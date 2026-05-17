# SintaxBot

Tutor interactivo de **análisis sintáctico** para 1º de Bachillerato (español de España).

Aplicación web de una sola página (`index.html`) que propone oraciones para analizar, evalúa la respuesta del alumno y le da feedback pedagógico con un sistema de XP y niveles.

## Características

- **Tres niveles de dificultad**: principiante, intermedio y avanzado.
- **Dos modos de práctica**:
  - **Offline**: banco de oraciones incluido, sin necesidad de conexión ni clave de API.
  - **Con IA**: genera oraciones nuevas y evalúa respuestas usando un LLM.
- **Contenidos cubiertos**: sujeto (núcleo, determinante, CN, aposición), predicado verbal (CD, CI, CC, CRég, CPred, CAg), predicado nominal (cópula + atributo) y oraciones impersonales, reflexivas y pasivas.
- **Gamificación**: XP, racha y progreso acumulado guardados en `localStorage`.
- **Tema claro/oscuro** automático según el sistema.

## Uso

Abre `index.html` directamente en el navegador. No hay que instalar nada.

```bash
open index.html
```

## Configuración del modo IA

SintaxBot funciona con cualquier endpoint compatible con Anthropic u OpenAI:

- **Anthropic** (Claude) — requiere clave `sk-ant-...`
- **OpenAI** — requiere clave `sk-...`
- **Ollama / LM Studio** y otros endpoints locales — sin clave

La configuración (proveedor, URL, modelo y clave) se guarda localmente en el navegador.

