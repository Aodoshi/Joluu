import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import { AppHeader } from '@/widgets/app-header/ui/AppHeader'

const DashboardPage = lazy(() => import('@/pages/dashboard/ui/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const SchedulePage = lazy(() => import('@/pages/schedule/ui/SchedulePage').then((module) => ({ default: module.SchedulePage })))
const JoinPage = lazy(() => import('@/pages/join/ui/JoinPage').then((module) => ({ default: module.JoinPage })))
const SettingsPage = lazy(() => import('@/pages/settings/ui/SettingsPage').then((module) => ({ default: module.SettingsPage })))
const MeetingRoom = lazy(() => import('@/pages/meeting/ui/MeetingRoom').then((module) => ({ default: module.MeetingRoom })))

function PageLoading() {
  return <div className="mx-auto max-w-[1180px] px-5 py-9 text-sm text-[#85857d]" role="status">Joluu</div>
}

function Layout() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="app-canvas min-h-[calc(100vh-68px)]">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="meeting/:id" element={<Suspense fallback={<PageLoading />}><MeetingRoom /></Suspense>} />
      </Routes>
    </BrowserRouter>
  )
}
