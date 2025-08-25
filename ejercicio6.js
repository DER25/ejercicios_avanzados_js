function swap(arr, index1, index2) {
  // Validamos que los índices estén dentro del rango del array
  if (
    !Array.isArray(arr) ||
    index1 < 0 ||
    index1 >= arr.length ||
    index2 < 0 ||
    index2 >= arr.length
  ) {
    throw new Error('Índices inválidos o entrada no es un array')
  }

  // Intercambiamos los elementos
  const temp = arr[index1]
  arr[index1] = arr[index2]
  arr[index2] = temp

  return arr
}

const fantasticFour = [
  'La antorcha humana',
  'Mr. Fantástico',
  'La mujer invisible',
  'La cosa'
]

const resultado = swap(fantasticFour, 0, 3)
console.log(resultado)
// ["La cosa", "Mr. Fantástico", "La mujer invisible", "La antorcha humana"]
