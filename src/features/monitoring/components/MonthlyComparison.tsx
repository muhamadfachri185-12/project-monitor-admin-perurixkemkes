"use client"

import { useState } from "react"

import type { MonthlyProgress } from "@/features/documents/types"

interface MonthlyComparisonProps {
  data: MonthlyProgress[]
}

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

export default function MonthlyComparison({ data }: MonthlyComparisonProps) {
  const currentMonth = new Date().getMonth() + 1

  const [firstMonth, setFirstMonth] = useState(
    currentMonth > 1 ? currentMonth - 1 : 1,
  )

  const [secondMonth, setSecondMonth] = useState(currentMonth)

  const firstData = data.find((item) => item.month === firstMonth)
  const secondData = data.find((item) => item.month === secondMonth)

  const firstPercentage = firstData?.completionPercentage ?? 0
  const secondPercentage = secondData?.completionPercentage ?? 0

  const difference = Number((secondPercentage - firstPercentage).toFixed(2))
  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='border-b p-5'>
        <h2 className='font-semibold'>Monthly Comparison</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Compare document completion between two months.
        </p>
      </div>

      <div className='grid gap-5 p-5 md:grid-cols-2'>
        <div className='space-y-3'>
          <label className='text-sm font-medium'>First Month</label>

          <select
            value={firstMonth}
            onChange={(e) => setFirstMonth(Number(e.target.value))}
            className='w-full rounded-md border bg-background px-3 py-2 text-sm'
          >
            {months.map((month, index) => (
              <option key={index + 1} value={index + 1}>
                {month}
              </option>
            ))}
          </select>

          <p className='text-3xl font-bold'>{firstPercentage.toFixed(1)}%</p>

          <p className='text-sm text-muted-foreground'>
            {firstData?.statuses.done ?? 0} of {firstData?.total ?? 0} documents
            completed
          </p>
        </div>

        <div className='space-y-3'>
          <label className='text-sm font-medium'>Second Month</label>

          <select
            value={secondMonth}
            onChange={(e) => setSecondMonth(Number(e.target.value))}
            className='w-full rounded-md border bg-background px-3 py-2 text-sm'
          >
            {months.map((month, index) => (
              <option key={index + 1} value={index + 1}>
                {month}
              </option>
            ))}
          </select>

          <p className='text-3xl font-bold'>{secondPercentage.toFixed(1)}%</p>

          <p className='text-sm text-muted-foreground'>
            {secondData?.statuses.done ?? 0} of {secondData?.total ?? 0}{" "}
            documents completed
          </p>
        </div>
      </div>

      <div className='border-t p-5'>
        <p className='text-sm text-muted-foreground'>Completion difference</p>

        <p
          className={`mt-1 text-2xl font-bold ${
            difference > 0
              ? "text-green-600"
              : difference < 0
                ? "text-red-600"
                : "text-muted-foreground"
          }`}
        >
          {difference > 0 ? "+" : ""}
          {difference.toFixed(2)} percentage points
        </p>

        <p className='mt-1 text-xs text-muted-foreground'>
          {difference > 0
            ? "Completion increased."
            : difference < 0
              ? "Completion decreased."
              : "No change in completion percentage."}
        </p>
      </div>
    </div>
  )
}
