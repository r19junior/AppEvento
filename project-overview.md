---
description: Información general sobre el proyecto de predicción de palabras Sareth
globs: **/*.{cpp,h,ui,txt,csv}
---

# Project Overview: SarethCompletadorPalabras

Este proyecto es un **Completador y Predictor de Palabras** desarrollado en C++ utilizando el framework **Qt**. Su objetivo es procesar texto en tiempo real para sugerir la palabra más probable basándose en un modelo de Bigramas.

## Stack Tecnológico
- **Lenguaje:** C++17/20
- **Framework:** Qt 6.x (v0 para la interfaz gráfica)
- **Sistema de Construcción:** CMake
- **Base de Datos:** CSV (`bigrams.csv`) para el almacenamiento de frecuencias de palabras.

## Componentes Clave
- `main.cpp`: Punto de entrada que inicializa la aplicación Qt.
- `mainwindow.h/cpp`: Controla la interfaz de usuario y la interacción con el usuario.
- `LectorCSV`: Clase encargada de parsear los datos de frecuencia.
- `Predictor/ModeloBigram`: Lógica central que calcula las probabilidades de las palabras.
- `SString`: Clase personalizada para el manejo de cadenas de texto dentro del dominio del proyecto.

## Configuración
- El archivo de datos principal debe residir en una carpeta `data/` o junto al ejecutable.
- Los archivos `.ui` definen la disposición de la interfaz y no deben modificarse manualmente si se usa Qt Designer.