// Cinema Seat Manager
// La sala se representa con una matriz (arreglo bidimensional):
// cada fila es un arreglo de asientos y cada asiento vale 0 (libre) o 1 (ocupado).
// Para el personal del cine, filas y columnas se numeran desde 1.

export const ROWS: number = 8;
export const COLUMNS: number = 10;

const FREE: number = 0;
const TAKEN: number = 1;

// Crea la sala vacía: una matriz de ROWS filas por COLUMNS columnas llena de 0.
export function createSeatingChart(rows: number = ROWS, columns: number = COLUMNS): number[][] {
  const seats: number[][] = [];
  for (let row = 0; row < rows; row++) {
    const seatRow: number[] = [];
    for (let column = 0; column < columns; column++) {
      seatRow.push(FREE);
    }
    seats.push(seatRow);
  }
  return seats;
}

// Imprime la sala en la consola: X = ocupado, L = libre,
// con los números de columna arriba y el número de fila al principio de cada línea.
export function printSeatingChart(seats: number[][]): void {
  let header: string = "        ";
  for (let column = 1; column <= seats[0].length; column++) {
    header += column.toString().padStart(3, " ");
  }
  console.log(header);

  for (let row = 0; row < seats.length; row++) {
    let line: string = "Fila " + (row + 1).toString().padStart(2, " ") + " ";
    for (let column = 0; column < seats[row].length; column++) {
      const symbol: string = seats[row][column] === TAKEN ? "X" : "L";
      line += symbol.padStart(3, " ");
    }
    console.log(line);
  }
}

// Comprueba que la fila y la columna (empezando en 1) existen en la sala.
function isValidPosition(seats: number[][], row: number, column: number): boolean {
  if (!Number.isInteger(row) || !Number.isInteger(column)) {
    return false;
  }
  return row >= 1 && row <= seats.length && column >= 1 && column <= seats[0].length;
}

// Reserva el asiento indicado (fila y columna empezando en 1).
// Antes de reservar comprueba que el asiento existe y que no está ocupado.
// Devuelve un mensaje que dice si la reserva ha salido bien o no.
export function reserveSeat(seats: number[][], row: number, column: number): string {
  if (!isValidPosition(seats, row, column)) {
    return `Error: el asiento fila ${row}, columna ${column} no existe en esta sala.`;
  }
  if (seats[row - 1][column - 1] === TAKEN) {
    return `No disponible: el asiento fila ${row}, columna ${column} ya está ocupado.`;
  }
  seats[row - 1][column - 1] = TAKEN;
  return `Reserva confirmada: fila ${row}, columna ${column}.`;
}

// Cuenta los asientos ocupados y libres de toda la sala.
// Devuelve un arreglo de dos números: [ocupados, libres].
export function countSeats(seats: number[][]): number[] {
  let taken: number = 0;
  let free: number = 0;
  for (let row = 0; row < seats.length; row++) {
    for (let column = 0; column < seats[row].length; column++) {
      if (seats[row][column] === TAKEN) {
        taken++;
      } else {
        free++;
      }
    }
  }
  return [taken, free];
}

// Busca el primer par de asientos libres contiguos en la misma fila,
// recorriendo la sala de la fila 1 a la última y de izquierda a derecha.
// Devuelve [fila, columna del primer asiento, columna del segundo asiento] empezando en 1,
// o un arreglo vacío si no hay ningún par libre.
export function findAdjacentPair(seats: number[][]): number[] {
  for (let row = 0; row < seats.length; row++) {
    for (let column = 0; column < seats[row].length - 1; column++) {
      if (seats[row][column] === FREE && seats[row][column + 1] === FREE) {
        return [row + 1, column + 1, column + 2];
      }
    }
  }
  return [];
}

// Convierte el resultado de findAdjacentPair en un mensaje para el personal.
export function describeAdjacentPair(pair: number[]): string {
  if (pair.length === 0) {
    return "No hay dos asientos libres juntos en ninguna fila.";
  }
  return `Asientos juntos disponibles: fila ${pair[0]}, columnas ${pair[1]} y ${pair[2]}.`;
}

// Muestra un resumen de ocupación con mensajes claros.
export function printSummary(seats: number[][]): void {
  const counts: number[] = countSeats(seats);
  console.log(`Ocupados: ${counts[0]} | Libres: ${counts[1]}`);
  if (counts[1] === 0) {
    console.log("Sala completa: no quedan asientos disponibles.");
  }
  console.log(describeAdjacentPair(findAdjacentPair(seats)));
}
