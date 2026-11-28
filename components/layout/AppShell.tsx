"use client"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Sidebar } from "./Sidebar"
import { Topbar } from "./Topbar"
const authRoutes = ["/login", "/register"]
export function AppShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname()
	const [mobileOpen, setMobileOpen] = useState(false)
	const [collapsed, setCollapsed] = useState(false)
	if (authRoutes.includes(pathname))
		return (
			<div className='min-h-screen bg-slate-50 dark:bg-slate-950'>
				{children}
			</div>
		)
	return (
		<div className='min-h-screen bg-slate-50 dark:bg-[#080f1d]'>
			<Sidebar
				open={mobileOpen}
				onClose={() => setMobileOpen(false)}
				collapsed={collapsed}
				onCollapse={() => setCollapsed((v) => !v)}
			/>
			<div
				className={`min-h-screen transition-all duration-200 ${collapsed ? "lg:pl-[84px]" : "lg:pl-[268px]"}`}
			>
				<Topbar onMenu={() => setMobileOpen(true)} />
				<main className='mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8'>
					{children}
				</main>
				<footer className='px-4 pb-6 text-center text-[11px] text-slate-400 sm:px-6 lg:px-8'>
					© 2026 MC CRM · Ichki boshqaruv tizimi
				</footer>
			</div>
		</div>
	)
}
