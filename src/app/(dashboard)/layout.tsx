import { Sidebar } from "@/components/layout/Sidebar"

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex min-h-screen w-full bg-gray-50'>
      <Sidebar />

      <main className='min-w-0 flex-1'>
        <div className='mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8'>
          {children}
        </div>
      </main>
    </div>
  )
}
