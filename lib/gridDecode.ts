/**
 * Convert a 16-bit binary string to a decimal number
 * @param bitstring - A string of 16 binary digits (0s and 1s)
 * @returns The decimal representation of the binary string
 */
export function decodeBinaryToNumber(bitstring: string): number {
  if (!/^[01]{16}$/.test(bitstring)) {
    throw new Error('Invalid bitstring: must be exactly 16 binary digits');
  }
  return parseInt(bitstring, 2);
}

/**
 * Convert a 16-bit binary string to a hexadecimal string
 * @param bitstring - A string of 16 binary digits (0s and 1s)
 * @returns The hexadecimal representation of the binary string
 */
export function decodeBinaryToHex(bitstring: string): string {
  const decimal = decodeBinaryToNumber(bitstring);
  return '0x' + decimal.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Convert a decimal number to a 16-bit binary string
 * @param num - A decimal number (0-65535)
 * @returns A 16-character binary string
 */
export function numberToBinary(num: number): string {
  if (num < 0 || num > 65535) {
    throw new Error('Number must be between 0 and 65535 for 16-bit representation');
  }
  return num.toString(2).padStart(16, '0');
}

/**
 * Validate a 4x4 grid pattern array and convert to binary string
 * @param grid - A 4x4 array where each cell is true (black/1) or false (white/0)
 * @returns A 16-character binary string
 */
export function gridToBinary(grid: boolean[][]): string {
  if (grid.length !== 4 || !grid.every(row => row.length === 4)) {
    throw new Error('Grid must be 4x4');
  }
  
  let bitstring = '';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      bitstring += grid[row][col] ? '1' : '0';
    }
  }
  
  return bitstring;
}

/**
 * Convert a binary string to a 4x4 grid pattern array
 * @param bitstring - A string of 16 binary digits
 * @returns A 4x4 array where each cell is true (black/1) or false (white/0)
 */
export function binaryToGrid(bitstring: string): boolean[][] {
  if (!/^[01]{16}$/.test(bitstring)) {
    throw new Error('Invalid bitstring: must be exactly 16 binary digits');
  }
  
  const grid: boolean[][] = [];
  let index = 0;
  
  for (let row = 0; row < 4; row++) {
    grid[row] = [];
    for (let col = 0; col < 4; col++) {
      grid[row][col] = bitstring[index] === '1';
      index++;
    }
  }
  
  return grid;
}
