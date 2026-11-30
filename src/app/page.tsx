'use client'

import { useState } from 'react'
import { LayoutDashboard, CalendarDays, Users, Wallet, Menu } from 'lucide-react'
import { Sidebar, MobileHeader } from '@/components/solafios/sidebar'
import { DashboardView } from '@/components/solafios/dashboard-view'
import { ScheduleView } from '@/components/solafios/schedule-view'
import { CalendarView } from '@/components/solafios/calendar-view'
import { StudentsView } from '@/components/solafios/students-view'
import { StudentDetailView } from '@/components/solafios/student-detail-view'
import { SessionsView } from '@/components/solafios/sessions-view'
import { PaymentsView } from '@/components/solafios/payments-view'
import { FamiliesView } from '@/components/solafios/families-view'
import { HolidaysView } from '@/components/solafios/holidays-view'
import { LocationsView } from '@/components/solafios/locations-view'
import { YearsView } from '@/components/solafios/years-view'
import { SettingsView } from '@/components/solafios/settings-view'
import { useView } from '@/lib/use-view'
import {
  Sheet, SheetContent,
} from '@/components/ui/sheet'

export default function Home() {
  const { view, setView, studentId, setStudentId } = useView()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  
  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 border-l border-sidebar-border flex-shrink-0 glass-sidebar">
        <div className="sticky top-0 h-screen">
          <Sidebar view={view} setView={setView} />
        </div>
      </aside>
      
      {/* Mobile sidebar (drawer) */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="right" className="w-72 p-0 glass-sidebar">
          <Sidebar view={view} setView={setView} onNavigate={() => setMobileNavOpen(false)} />
        </SheetContent>
      </Sheet>
      
      {/* Main content */}
      <main className="flex-1 min-w-0 flex flex-col">
        <MobileHeader view={view} onMenu={() => setMobileNavOpen(true)} />
        <div key={view} className="view-enter flex-1 p-4 pb-28 md:pb-6 md:p-6 max-w-6xl mx-auto w-full">
          {view === 'dashboard' && <DashboardView setView={setView} />}
          {view === 'schedule' && <ScheduleView setView={setView} setStudentId={setStudentId} />}
          {view === 'calendar' && <CalendarView setView={setView} setStudentId={setStudentId} />}
          {view === 'students' && <StudentsView setView={setView} setStudentId={setStudentId} />}
          {view === 'student-detail' && <StudentDetailView studentId={studentId} setView={setView} />}
          {view === 'sessions' && <SessionsView />}
          {view === 'payments' && <PaymentsView />}
          {view === 'families' && <FamiliesView />}
          {view === 'holidays' && <HolidaysView />}
          {view === 'locations' && <LocationsView />}
          {view === 'years' && <YearsView />}
          {view === 'settings' && <SettingsView />}
        </div>
      </main>
      {/* Mobile bottom nav (light glass) */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-40 glass rounded-full px-2 py-1.5 flex items-center justify-around">
        {([
          ['dashboard', 'الرئيسية', LayoutDashboard],
          ['schedule', 'الجدول', CalendarDays],
          ['students', 'الطلاب', Users],
          ['payments', 'المدفوعات', Wallet],
        ] as const).map(([k, label, Icon]) => (
          <button key={k} onClick={() => setView(k)}
            className={`nav-tab flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] ${view === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>
            <Icon className="w-5 h-5" />{label}
          </button>
        ))}
        <button onClick={() => setMobileNavOpen(true)} className="nav-tab flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] text-muted-foreground">
          <Menu className="w-5 h-5" />المزيد
        </button>
      </nav>
    </div>
  )
}
