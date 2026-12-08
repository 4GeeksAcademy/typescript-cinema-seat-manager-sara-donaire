# Cinema Seat Manager

Prototipo de línea de comandos en TypeScript para gestionar las reservas de una sala de cine de 8 filas y 10 asientos por fila.

La sala se guarda en una matriz (arreglo bidimensional): `0` es un asiento libre y `1` uno ocupado. En consola se muestra `L` para libre y `X` para ocupado.

## Cómo ejecutarlo

```bash
npm install
npm run console    # ejecuta los 4 escenarios de prueba en la consola
npm run typecheck  # comprueba que no hay errores de TypeScript
```

## Funciones (src/cinema.ts)

| Función | Qué hace |
|---|---|
| `createSeatingChart()` | Crea la sala vacía: matriz de 8 x 10 llena de 0 |
| `printSeatingChart(seats)` | Imprime la sala con números de fila y columna |
| `reserveSeat(seats, fila, columna)` | Reserva un asiento si existe y está libre; devuelve un mensaje de éxito o error |
| `countSeats(seats)` | Devuelve `[ocupados, libres]` |
| `findAdjacentPair(seats)` | Devuelve el primer par de asientos libres juntos en la misma fila como `[fila, columna1, columna2]`, o `[]` si no hay |
| `describeAdjacentPair(par)` | Convierte ese resultado en un mensaje para el personal |
| `printSummary(seats)` | Muestra ocupados, libres, si la sala está completa y si hay asientos juntos |

Filas y columnas se numeran desde 1, como las ve el personal del cine.

## Escenarios de prueba (src/main.ts)

1. Sala vacía
2. Sala parcialmente ocupada (incluye reservar un asiento ya ocupado y posiciones que no existen)
3. Sala casi llena con solo asientos sueltos
4. Sala completamente llena

No se usan objetos ni clases: todos los datos de la sala están en la matriz.
