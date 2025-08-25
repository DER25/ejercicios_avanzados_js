function rollDice(faces) {
  return Math.floor(Math.random() * faces) + 1
}

// Ejemplos:
console.log(rollDice(6)) // Simula un dado de 6 caras (1 a 6)
console.log(rollDice(20)) // Simula un dado de 20 caras (1 a 20)
console.log(rollDice(100)) // Simula un dado de 100 caras (1 a 100)
