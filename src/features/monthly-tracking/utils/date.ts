export function getMonthName(month: number): string {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return months[month - 1] || ""
}

export function getMonthYearLabel(month: number, year: number): string {
  return `${getMonthName(month)} ${year}`
}
