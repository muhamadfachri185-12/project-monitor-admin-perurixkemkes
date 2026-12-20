"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

import type { ProjectStatusDistribution } from "../types"

interface ProjectStatusChartProps {
  data: ProjectStatusDistribution[]
}

const statusConfig = {
  NOT_STARTED: {
    label: "Not Started",
    color: "#94A3B8",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "#F59E0B",
  },
  DONE: {
    label: "Done",
    color: "#22C55E",
  },
  CARRY_OVER: {
    label: "Carry Over",
    color: "#A78BFA",
  },
}

export function ProjectStatusChart({ data }: ProjectStatusChartProps) {
  const chartData = data.map((item) => ({
    ...item,
    name: statusConfig[item.status].label,
    color: statusConfig[item.status].color,
  }))

  const totalProjects = data.reduce((total, item) => total + item.count, 0)

  return (
    <div className='rounded-xl border bg-white p-6 shadow-sm'>
      <div className='mb-5'>
        <h2 className='text-lg font-semibold text-gray-900'>
          Project Status Distribution
        </h2>
        <p className='text-sm text-gray-500'>
          Overview of projects by their current status.
        </p>
      </div>

      {totalProjects === 0 ? (
        <div className='flex h-64 items-center justify-center text-sm text-gray-500'>
          No project data available.
        </div>
      ) : (
        <div className='grid grid-cols-1 items-center gap-6 sm:grid-cols-2'>
          <div className='relative h-64'>
            <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey='count'
                  nameKey='name'
                  cx='50%'
                  cy='50%'
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  stroke='none'
                >
                  {chartData.map((item) => (
                    <Cell key={item.status} fill={item.color} />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [`${value} projects`, "Total"]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
              <span className='text-3xl font-bold text-gray-900'>
                {totalProjects}
              </span>
              <span className='text-xs text-gray-500'>Total Projects</span>
            </div>
          </div>

          <div className='space-y-4'>
            {chartData.map((item) => (
              <div
                key={item.status}
                className='flex items-center justify-between gap-3'
              >
                <div className='flex items-center gap-2'>
                  <span
                    className='h-3 w-3 rounded-full'
                    style={{ backgroundColor: item.color }}
                  />
                  <span className='text-sm text-gray-600'>{item.name}</span>
                </div>

                <div className='text-right'>
                  <span className='text-sm font-semibold text-gray-900'>
                    {item.count}
                  </span>
                  <span className='ml-2 text-xs text-gray-500'>
                    {item.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
