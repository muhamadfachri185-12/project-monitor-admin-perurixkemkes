"use client"

import Link from "next/link"

import { useDashboard } from "@/features/dashboard/hooks/useDashboard"
import { MetricCard } from "@/features/dashboard/components/MetricCard"
import { ProjectStatusChart } from "@/features/dashboard/components/ProjectStatusChart"

export default function DashboardPage() {
  const { stats, projectStatusDistribution, loading, error, refetch } =
    useDashboard()

  if (loading) {
    return (
      <div className='flex min-h-[60vh] items-center justify-center'>
        <p className='text-sm text-gray-500'>Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className='rounded-xl border border-red-200 bg-red-50 p-6'>
        <p className='font-medium text-red-700'>Failed to load dashboard</p>
        <p className='mt-1 text-sm text-red-600'>{error}</p>

        <button
          onClick={() => void refetch()}
          className='mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700'
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className='space-y-8'>
      {/* Page Header */}
      <div>
        <h1 className='text-2xl font-bold tracking-tight text-gray-900'>
          Project Overview
        </h1>
        <p className='mt-1 text-sm text-gray-500'>
          Overview of your projects and document activities.
        </p>
      </div>

      {/* Metrics */}
      {stats && (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          <MetricCard
            title='Total Projects'
            value={stats.totalProjects}
            description='All registered projects'
          />

          <MetricCard
            title='Active Projects'
            value={stats.activeProjects}
            description='Currently in progress'
            variant='warning'
          />

          <MetricCard
            title='Completed Projects'
            value={stats.completedProjects}
            description='Successfully completed'
            variant='success'
          />

          <MetricCard
            title='Not Started'
            value={stats.notStartedProjects}
            description='Projects waiting to start'
          />

          <MetricCard
            title='Carry Over'
            value={stats.carryOverProjects}
            description='Projects carried over'
            variant='warning'
          />

          <MetricCard
            title='Total Documents'
            value={stats.totalDocuments}
            description='All registered documents'
          />
        </div>
      )}

      {/* Project Status Chart */}
      <ProjectStatusChart data={projectStatusDistribution} />

      {/* Quick Actions */}
      <div>
        <h2 className='mb-4 text-lg font-semibold text-gray-900'>
          Quick Actions
        </h2>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <Link
            href='/projects'
            className='rounded-xl border bg-white p-5 transition-colors hover:bg-gray-50'
          >
            <h3 className='font-semibold text-gray-900'>Manage Projects</h3>
            <p className='mt-1 text-sm text-gray-500'>
              View and manage all registered projects.
            </p>
          </Link>

          <Link
            href='/documents'
            className='rounded-xl border bg-white p-5 transition-colors hover:bg-gray-50'
          >
            <h3 className='font-semibold text-gray-900'>Manage Documents</h3>
            <p className='mt-1 text-sm text-gray-500'>
              Create, update, and manage project documents.
            </p>
          </Link>
        </div>
      </div>
    </div>
  )
}
