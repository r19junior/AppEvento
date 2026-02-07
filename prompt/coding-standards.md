---
description: Estándares de codificación para C++ y Qt
globs: **/*.{cpp,h}
---

# Coding Standards

## Modern C++
- Preferir el uso de **Smart Pointers** (`std::unique_ptr`, `std::shared_ptr`) en lugar de `new/delete` manuales.
- Usar `const` de manera agresiva para métodos que no modifican el estado de la clase.

## Qt Best Practices
- **Signals & Slots:** Usar la sintaxis moderna de Qt 5+ para conectar señales: 
  `connect(sender, &Sender::signal, receiver, &Receiver::slot);`
- **Gestión de Memoria:** Recordar que en Qt, los objetos con un `parent` son eliminados automáticamente por el sistema de jerarquía de objetos de Qt.

## Manejo de Strings
- El proyecto utiliza una clase personalizada `SString`. 
- Al interactuar con la interfaz de Qt, convertir siempre a `QString` usando los métodos de conversión adecuados.
- Para el procesamiento de Bigramas, priorizar la eficiencia en la búsqueda de subcadenas.

## Error Handling
- Validar siempre la apertura de archivos en `LectorCSV`.
- Si un archivo CSV no se encuentra, la aplicación debe mostrar un mensaje de error o loguearlo en lugar de cerrarse inesperadamente.