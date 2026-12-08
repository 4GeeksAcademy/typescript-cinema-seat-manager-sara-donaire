import {
  createSeatingChart,
  printSeatingChart,
  reserveSeat,
  printSummary,
  ROWS,
  COLUMNS,
} from "./cinema";

// Llena la sala entera reservando todos los asientos, salvo los que se indiquen.
// Cada asiento a dejar libre va como [fila, columna] empezando en 1.
function fillRoomExcept(seats: number[][], seatsToKeepFree: number[][]): void {
  for (let row = 1; row <= ROWS; row++) {
    for (let column = 1; column <= COLUMNS; column++) {
      let keepFree: boolean = false;
      for (let i = 0; i < seatsToKeepFree.length; i++) {
        if (seatsToKeepFree[i][0] === row && seatsToKeepFree[i][1] === column) {
          keepFree = true;
        }
      }
      if (!keepFree) {
        reserveSeat(seats, row, column);
      }
    }
  }
}

function printTitle(title: string): void {
  console.log("\n==============================================");
  console.log(title);
  console.log("==============================================");
}

// ESCENARIO 1: sala vacía
printTitle("ESCENARIO 1: Sala vacía");
const emptyRoom: number[][] = createSeatingChart();
printSeatingChart(emptyRoom);
printSummary(emptyRoom);

// ESCENARIO 2: sala parcialmente ocupada
printTitle("ESCENARIO 2: Sala parcialmente ocupada");
const partialRoom: number[][] = createSeatingChart();
console.log(reserveSeat(partialRoom, 1, 1));
console.log(reserveSeat(partialRoom, 1, 2));
console.log(reserveSeat(partialRoom, 1, 4));
console.log(reserveSeat(partialRoom, 4, 5));
console.log(reserveSeat(partialRoom, 4, 6));
console.log(reserveSeat(partialRoom, 8, 10));
console.log(reserveSeat(partialRoom, 4, 5)); // asiento ya ocupado
console.log(reserveSeat(partialRoom, 9, 3)); // fila que no existe
console.log(reserveSeat(partialRoom, 2, 11)); // columna que no existe
printSeatingChart(partialRoom);
printSummary(partialRoom);

// ESCENARIO 3: sala casi llena, solo quedan asientos sueltos
printTitle("ESCENARIO 3: Sala casi llena (solo asientos sueltos)");
const almostFullRoom: number[][] = createSeatingChart();
fillRoomExcept(almostFullRoom, [
  [2, 3],
  [5, 7],
  [8, 1],
  [8, 3],
  [8, 5],
]);
printSeatingChart(almostFullRoom);
printSummary(almostFullRoom);
console.log(reserveSeat(almostFullRoom, 5, 7));
printSummary(almostFullRoom);

// ESCENARIO 4: sala completamente llena
printTitle("ESCENARIO 4: Sala completamente llena");
const fullRoom: number[][] = createSeatingChart();
fillRoomExcept(fullRoom, []);
printSeatingChart(fullRoom);
printSummary(fullRoom);
console.log(reserveSeat(fullRoom, 3, 3));

export {};
