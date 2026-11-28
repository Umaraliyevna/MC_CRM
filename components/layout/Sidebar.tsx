"use client"
import { DIRECTIONS, DIRECTION_META } from "@/lib/constants"
import clsx from "clsx"
import {
	Activity,
	BarChart3,
	Building2,
	ChevronLeft,
	ChevronRight,
	ClipboardList,
	LayoutDashboard,
	PhoneCall,
	Settings2,
	ShieldCheck,
	Users,
	Workflow,
	X,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
const mainLinks = [
	{ href: "/", label: "Boshqaruv paneli", icon: LayoutDashboard },
	{ href: "/tasks", label: "Vazifalar", icon: ClipboardList },
	{ href: "/leads", label: "Marketing / Lidlar", icon: Activity },
	{ href: "/calls", label: "Qo'ng'iroqlar", icon: PhoneCall },
	{ href: "/employees", label: "Xodimlar", icon: Users },
	{ href: "/reports", label: "Hisobotlar", icon: BarChart3 },
	{ href: "/automation", label: "Workflow automation", icon: Workflow },
]
export function Sidebar({
	open,
	onClose,
	collapsed,
	onCollapse,
}: {
	open: boolean
	onClose: () => void
	collapsed: boolean
	onCollapse: () => void
}) {
	const pathname = usePathname()
	return (
		<>
			{open && (
				<button
					aria-label='Menyuni yopish'
					onClick={onClose}
					className='fixed inset-0 z-40 bg-slate-950/50 lg:hidden'
				/>
			)}
			<aside
				className={clsx(
					"fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 dark:border-slate-800 dark:bg-slate-950 lg:translate-x-0",
					open ? "translate-x-0" : "-translate-x-full",
					collapsed ? "w-[84px]" : "w-[268px]",
				)}
			>
				<div className='flex h-[76px] items-center justify-between border-b border-slate-100 px-5 dark:border-slate-800'>
					<Link
						href='/'
						onClick={onClose}
						className='flex min-w-0 items-center gap-3'
					>
						<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white'>
							<Building2 size={21} />
						</span>
						{!collapsed && (
							<span className='min-w-0'>
								<span className='block text-[18px] font-semibold uppercase '>
									MC Consult
								</span>
							</span>
						)}
					</Link>
					<button
						onClick={onClose}
						className='rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden'
					>
						<X size={18} />
					</button>
				</div>
				<div className='flex-1 overflow-y-auto px-3 py-5'>
					{!collapsed && (
						<p className='px-3 pb-3 text-[10px] font-bold uppercase tracking-[.17em] text-slate-400'>
							Ish maydoni
						</p>
					)}
					<nav className='space-y-1'>
						{mainLinks.map((item) => {
							const active =
								item.href === "/"
									? pathname === "/"
									: pathname.startsWith(item.href)
							return (
								<Link
									key={item.href}
									href={item.href}
									onClick={onClose}
									title={collapsed ? item.label : undefined}
									className={clsx(
										"flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
										active
											? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
											: "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white",
										collapsed && "justify-center px-2",
									)}
								>
									<item.icon size={19} className='shrink-0' />
									{!collapsed && <span>{item.label}</span>}
									{!collapsed && active && (
										<span className='ml-auto h-1.5 w-1.5 rounded-full bg-blue-600' />
									)}
								</Link>
							)
						})}
					</nav>
					{!collapsed && (
						<p className='mb-2 mt-7 px-3 text-[10px] font-bold uppercase tracking-[.17em] text-slate-400'>
							Yo'nalishlar
						</p>
					)}
					<nav className='space-y-1'>
						{DIRECTIONS.map((dir) => {
							const href = `/directions/${encodeURIComponent(dir)}`
							const active = pathname === href
							return (
								<Link
									key={dir}
									href={href}
									onClick={onClose}
									title={collapsed ? dir : undefined}
									className={clsx(
										"flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition",
										active
											? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
											: "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900",
										collapsed && "justify-center px-2",
									)}
								>
									<span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'>
										{(() => {
											const Icon = DIRECTION_META[dir].icon
											return <Icon size={16} strokeWidth={2} />
										})()}
									</span>
									{!collapsed && <span className='truncate'>{dir}</span>}
								</Link>
							)
						})}
					</nav>
					{!collapsed && (
						<div className='mt-7 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900'>
							<div className='mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100'>
								<ShieldCheck size={17} className='text-blue-600' /> Tizim holati
							</div>

							<div className='mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800'>
								<div className='h-full w-3/4 rounded-full bg-blue-600' />
							</div>
						</div>
					)}
				</div>
				<div className='border-t border-slate-100 p-3 dark:border-slate-800'>
					<button
						onClick={onCollapse}
						className='hidden w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-50 lg:flex dark:hover:bg-slate-900'
					>
						{collapsed ? (
							<ChevronRight size={16} />
						) : (
							<>
								<ChevronLeft size={16} /> Menyuni yig'ish
							</>
						)}
					</button>
					<Link
						href='/settings'
						onClick={onClose}
						className={clsx(
							"flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900",
							collapsed && "justify-center",
						)}
					>
						<Settings2 size={19} />
						{!collapsed && "Sozlamalar"}
					</Link>
				</div>
			</aside>
		</>
	)
}
