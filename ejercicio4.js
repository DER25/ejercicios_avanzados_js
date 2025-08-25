function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i
    }
  }
  return -1 // Si no se encuentra
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text)
  if (index !== -1) {
    array.splice(index, 1)
  }
  return array
}

// Ejemplos:
const mainCharacters = [
  'Luke',
  'Leia',
  'Han Solo',
  'Chewbacca',
  'Rey',
  'Anakin',
  'Obi-Wan'
]

console.log(findArrayIndex(mainCharacters, 'Rey')) // 4
console.log(findArrayIndex(mainCharacters, 'Chewbacca')) // 3
console.log(findArrayIndex(mainCharacters, 'Yoda')) // -1

let personajes = [...mainCharacters] // Copia para no modificar el original
console.log(removeItem(personajes, 'Rey')) // ["Luke", "Leia", "Han Solo", "Chewbacca", "Anakin", "Obi-Wan"]
console.log(removeItem(personajes, 'Chewbacca')) // ["Luke", "Leia", "Han Solo", "Anakin", "Obi-Wan"]
console.log(removeItem(personajes, 'Yoda')) // No hace nada, retorna el array igual
