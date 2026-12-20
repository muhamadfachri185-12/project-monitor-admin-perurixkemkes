"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Users,
  Activity,
  LogOut,
  ChevronRight,
  ClipboardList,
} from "lucide-react"

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    icon: Activity,
    label: "Monitoring",
    href: "/monitoring",
  },
  {
    icon: FolderKanban,
    label: "Projects",
    href: "/projects",
  },
  {
    icon: FileText,
    label: "Documents",
    href: "/documents",
  },
  {
    icon: Users,
    label: "Personnel",
    href: "/personnel",
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error("Logout failed:", error.message)
      return
    }

    router.replace("/login")
    router.refresh()
  }

  return (
    <aside className='flex h-screen w-64 shrink-0 flex-col border-r bg-white'>
      {/* Logo */}
      <div className='border-b px-6 py-6'>
        <div className='flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm'>
            <ClipboardList className='h-5 w-5' />
          </div>

          <div>
            <h1 className='text-lg font-bold tracking-tight text-gray-900'>
              Project Monitor
            </h1>
            <p className='text-xs text-gray-500'>Project Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className='flex-1 px-3 py-5'>
        <div className='mb-3 px-3'>
          <p className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
            Main Menu
          </p>
        </div>

        <nav className='space-y-1'>
          {menuItems.map((item) => {
            const Icon = item.icon

            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/")

            return (
              <Link
                key={item.href}
                href={item.href}
                className='block'
                aria-current={isActive ? "page" : undefined}
              >
                <div
                  className={`
                    group flex items-center justify-between rounded-lg px-3 py-2.5
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }
                  `}
                >
                  <div className='flex items-center gap-3'>
                    <Icon
                      className={`h-5 w-5 ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    />

                    <span
                      className={`text-sm ${
                        isActive ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {isActive && (
                    <ChevronRight className='h-4 w-4 text-blue-600' />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Logout */}
      <div className='border-t p-4'>
        <Button
          variant='ghost'
          onClick={handleLogout}
          className='w-full justify-start gap-3 rounded-lg px-3 text-red-600 hover:bg-red-50 hover:text-red-700'
        >
          <LogOut className='h-5 w-5' />
          <span className='font-medium'>Logout</span>
        </Button>

        <p className='mt-3 text-center text-xs text-gray-400'>
          Project Monitor © 2026
        </p>
      </div>
    </aside>
  )
}
