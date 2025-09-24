const firstRow = 'Slow and steady wins the race'
const secondRow = 'You can say that again'

function countLetters (str, letter) {
  let count = 0
  for (let i = 0; i < str.length; i++) {
    if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
      count++
    }
  }
  return count
}

function getRow (firstRow, secondRow, letter = 'a') {
  const count1 = countLetters(firstRow, letter)
  const count2 = countLetters(secondRow, letter)

  if (count1 > count2) return firstRow
  else return secondRow
}

function task1 () {
  const row1 = prompt('Введіть перший рядок:', firstRow)
  const row2 = prompt('Введіть другий рядок:', secondRow)
  const letter = prompt('Яку букву порахувати?', 'a')

  const result = getRow(row1, row2, letter)
  alert(`Рядок з більшою кількістю "${letter}":\n${result}`)
}





function formattedPhone (phone) {
  let digits = phone.replace(/\D/g, '')

  if (digits.length === 12 && digits.startsWith('380')) {
    digits = '+' + digits
  } else if (digits.length === 11 && digits.startsWith('80')) {
    digits = '+3' + digits
  } else if (digits.length === 10 && digits.startsWith('0')) {
    digits = '+38' + digits
  } else if (digits.length === 13 && digits.startsWith('380')) {
    digits = '+' + digits
  } else {
    return 'Неправильний формат номера'
  }

  let code = digits.slice(3, 6)
  let part1 = digits.slice(6, 9)
  let part2 = digits.slice(9, 11)
  let part3 = digits.slice(11, 13)

  return `+38 (${code}) ${part1}-${part2}-${part3}`
}

function task2 () {
  const phone = prompt('Введіть номер телефону у форматі +380..., 380..., 0...')
  const result = formattedPhone(phone)
  alert(`Результат:\n${result}`)
}