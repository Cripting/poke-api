## Uso de IA

Durante el desarrollo de **PokéFusion** utilicé IA como apoyo en distintas etapas. Estas son las principales conclusiones:

- **Partes apoyadas**: usé IA para generar el esqueleto inicial de servicios (`FusionService`) y documentación en formato Markdown.  
- **Sugerencias aceptadas vs reescritas**: acepté la lógica propuesta para la combinación de nombres y el cálculo ponderado de stats; reescribí la gestión de imports y ajustes de Firebase porque necesitaban adaptarse a la versión real del proyecto.  
- **Riesgos detectados**:  
  - *Performance*: el cálculo de stats y la mezcla de tipos podían ser demasiado aleatorios mitigado fijando pesos limitados (`0.40/0.35/0.25`).    
- **Prompts y enfoque**: los prompts se orientaron a pedir estructuras de servicios, reglas de negocio para fusión y ejemplos de configuración de Firebase.  
- **Lecciones aprendidas**: la IA acelera la parte repetitiva (esqueletos y documentación), pero la configuración del entorno y la validación de resultados requieren criterio propio.  
- **Siguientes mejoras**: automatizar pruebas unitarias de los servicios.  

# Checklist de Auditoría

## 1. Reto elegido y alcance
- **Reto**: PokéFusion – fusión de 3 Pokémon usando PokeAPI.  
- **Alcance**: generación de un Pokémon nuevo (nombre, tipos, stats y 1–2 movimientos).  
- **Supuestos**:  
  - Se usa solo la PokeAPI pública (sin autenticación).  
  - Persistencia simple con `localStorage` (favoritos).  
  - App desplegada en Firebase Hosting (SPA).  

## 2. Arquitectura y dependencias
- **Framework**: Angular 20 (standalone components).  
- **Servicios**:  
  - `PokeApiService`: comunicación con PokeAPI.  
  - `FusionService`: lógica de fusión.  
- **Módulos**: standalone, no hay NgModules.  
- **Rutas**: mínima (vista principal con botón *Re-fusionar* y favoritos).  
- **Dependencias clave**:  
  - `@angular/common/http` (HTTP).  
  - `firebase-tools` (deploy).  

## 3. Modelo de datos
- **FusionPokemon** (objeto generado):  
  ```ts
  {
    name: string,
    types: string[],
    stats: Record<string, number>,
    moves: string[],
    parents: { id: number, name: string, sprite: string }[],
    spriteHint: string | null
  }

# URL pública:
- https://pokemonfusion-c8524.web.app

# Ejecutar
```bash
npm i
npm start
# http://localhost:4200



