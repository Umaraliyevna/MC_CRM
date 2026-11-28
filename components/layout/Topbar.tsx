"use client"
import { useTheme } from "@/components/providers/ThemeProvider"
import { Bell, ChevronDown, Menu, Moon, Search, Sun } from "lucide-react"
export function Topbar({ onMenu }: { onMenu: () => void }) {
	const { theme, toggleTheme } = useTheme()
	return (
		<header className='sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 sm:px-6 lg:px-8'>
			<div className='flex min-w-0 items-center gap-3'>
				<button
					onClick={onMenu}
					className='rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-900'
				>
					<Menu size={21} />
				</button>
				<div className='hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-400 md:flex dark:border-slate-800 dark:bg-slate-900'>
					<Search size={16} />
					<span className='w-44 text-xs'>Qidirish...</span>
					<kbd className='ml-4 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] dark:border-slate-700 dark:bg-slate-800'>
						⌘ K
					</kbd>
				</div>
				<span className='truncate text-sm font-bold text-slate-700 md:hidden dark:text-slate-200'>
					MC Consult CRM
				</span>
			</div>
			<div className='flex items-center gap-2 sm:gap-3'>
				<span className='hidden rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:inline-flex dark:bg-emerald-950/60 dark:text-emerald-300'>
					<span className='mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500' />{" "}
					Tizim faol
				</span>
				<button
					onClick={toggleTheme}
					aria-label='Mavzuni almashtirish'
					className='rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900'
				>
					{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
				</button>
				<button
					aria-label='Bildirishnomalar'
					className='relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900'
				>
					<Bell size={18} />
					<span className='absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500 dark:border-slate-950' />
				</button>
				<div className='hidden h-8 w-px bg-slate-200 sm:block dark:bg-slate-800' />
				<button className='flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50 dark:hover:bg-slate-900'>
					<span className='flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300'>
						AD
					</span>
					<span className='hidden text-left sm:block'>
						<span className='block text-xs font-bold text-slate-800 dark:text-white'>
							Admin Demo
						</span>
						<span className='block text-[10px] text-slate-400'>CRM egasi</span>
					</span>
					<ChevronDown size={14} className='hidden text-slate-400 sm:block' />
				</button>
			</div>
		</header>
	)
}
