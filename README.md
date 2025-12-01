# 🎄 AdventJS 2025 - Soluciones

Este proyecto contiene mis soluciones para los retos de programación de [adventJS](https://adventjs.dev/es).

## 🎯 ¿Qué es adventJS?

**adventJS** es un calendario de adviento con retos de programación creado por [midudev](https://midu.dev). Del **1 al 24 de diciembre**, cada día se libera un nuevo desafío de código para resolver con:

- ✅ JavaScript
- ✅ TypeScript
- ✅ Python

## 📊 Evaluación

Los retos se evalúan por:
- ⚡ **Velocidad de ejecución**
- 🧠 **Complejidad cognitiva**
- ✨ **Correctitud** (tests secretos incluidos)

**NO** se evalúa por número de líneas de código.

## ⚠️ Reglas Importantes

1. **No hardcodear tests** - La solución debe resolver el problema real, no solo pasar los tests visibles
2. **Tests secretos** - Existen pruebas ocultas que validan casos edge
3. **Múltiples intentos** - Puedes enviar soluciones ilimitadas, se guarda la mejor puntuación
4. **Orden aleatorio** - Los tests se ejecutan en diferente orden cada vez

## 🚀 Configuración del Proyecto

### Requisitos Previos
- Node.js (v18 o superior)
- npm o yarn

### Instalación

```bash
# Clonar el repositorio (o usar tu fork)
git clone <tu-repo>
cd ejercicios

# Instalar dependencias
npm install
```

### Scripts Disponibles

```bash
# Ejecutar código de desarrollo
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar código compilado
npm start

# Ejecutar tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ver cobertura de tests
npm run test:coverage

# Compilar en modo watch
npm run watch
```

## 📁 Estructura del Proyecto

```
src/
├── index.ts              # Punto de entrada principal
├── challenge1.ts         # Solución del reto 1
├── challenge1.test.ts    # Tests del reto 1
├── challenge2.ts         # Solución del reto 2
├── challenge2.test.ts    # Tests del reto 2
└── ...
```

## 💡 Estrategia para Resolver Retos

1. **Intenta resolverlo solo primero** - No veas soluciones de inmediato
2. **Si te trabas, busca pistas** - Revisa la documentación o conceptos relacionados
3. **Una vez resuelto, optimiza** - Mejora la complejidad y rendimiento
4. **Compara con top solutions** - Aprende técnicas nuevas de otros
5. **Aplica lo aprendido** - Usa nuevas técnicas en siguientes retos

## 🎓 Conceptos Clave a Dominar

### Arrays
- `.map()`, `.filter()`, `.reduce()`, `.sort()`
- `.find()`, `.findIndex()`, `.some()`, `.every()`
- `.slice()`, `.splice()`, `.concat()`, `.flat()`

### Strings
- `.split()`, `.join()`, `.slice()`, `.substring()`
- `.trim()`, `.padStart()`, `.padEnd()`
- `.replace()`, `.replaceAll()`, `.match()`

### Estructuras de Datos
- Objects, Arrays, Sets, Maps
- Stack, Queue patterns
- Recursión

### Algoritmos Básicos
- Búsqueda (lineal, binaria)
- Ordenamiento
- Dos punteros (two pointers)
- Sliding window

## 📈 Progreso

| Día | Reto | Estado | Puntuación |
|-----|------|--------|------------|
| 1   | Filter Gifts | ✅ | TBD |
| 2   | ... | ⏳ | - |
| ... | ... | ⏳ | - |

## 🏆 Objetivos

- ✅ Resolver los 24 retos
- ✅ Mejorar habilidades de TypeScript
- ✅ Optimizar complejidad algorítmica
- ✅ Practicar TDD (Test-Driven Development)
- ✅ Aprender nuevas técnicas y patrones

## 🔗 Enlaces Útiles

- [adventJS](https://adventjs.dev/es) - Sitio oficial
- [Discord de adventJS](https://discord.gg/midudev) - Comunidad
- [midudev en YouTube](https://www.youtube.com/@midudev) - Tutoriales y explicaciones

## 📝 Notas

Este proyecto usa:
- **TypeScript** para type safety
- **Jest** para testing
- **ts-node** para ejecución directa
- **ESLint/Prettier** (opcional) para code quality

---

**🎄 ¡Feliz Adviento y feliz código! 🎅**
