---
description: Reglas de organización de archivos y convenciones de nombres
globs: **/*.{cpp,h}
---

# Codebase Structure & Organization

## Organización de Directorios
- `header files (*.h)`: Contienen las declaraciones de clases y la lógica de plantillas.
- `source files (*.cpp)`: Implementación de la lógica de negocio y señales de Qt.
- `ui files (*.ui)`: Definiciones XML de la interfaz gráfica.

## Convenciones de Nombres
- **Clases:** PascalCase (ej. `LectorCSV`, `ModeloBigram`).
- **Métodos/Funciones:** camelCase (ej. `cargarDatos()`, `predecirSiguiente()`).
- **Variables:** camelCase o snake_case consistente.
- **Archivos:** Deben coincidir con el nombre de la clase que contienen.

## Patrones Identificados
- El proyecto separa la **Lógica de Datos** (`LectorCSV`) de la **Interfaz** (`MainWindow`). 
- Se debe evitar poner lógica de procesamiento pesado dentro del hilo principal de la UI para no bloquear la aplicación.