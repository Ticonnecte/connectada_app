export function validateTimeText(value: string) {
  const [h, m] = value.split(":")
  const hours = parseInt(h, 10)
  const minutes = parseInt(m, 10)

  const isValid =
    value.length === 5 && !isNaN(hours) && !isNaN(minutes) && hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59

  return isValid
}
