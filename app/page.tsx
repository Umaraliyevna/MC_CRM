import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import { StatCard } from "@/components/ui/StatCard"
import { DirectionGrid } from "@/features/dashboard/DirectionGrid"
import { TaskTable } from "@/features/tasks/TaskTable"
import { demoEmployees, demoTasks } from "@/lib/demo-data"
import {
	ArrowUpRight,
	CheckCircle2,
	Clock3,
	ListTodo,
	TrendingUp,
	UsersRound,
	Workflow,
} from "lucide-react"
import Link from "next/link"
export default function DashboardPage() {
	const done = demoTasks.filter((t) => t.status === "Bajarildi").length
	const overdue = demoTasks.filter((t) => t.status === "Kechikdi").length
	return (
		<div>
			<PageHeader
				eyebrow='Juma, 23-oktabr 2026'
				title='Xush kelibsiz, Admin '
				description='Bugungi ish jarayonlari, vazifalar va jamoangiz samaradorligini bir joyda kuzating.'
				action={
					<>
						<Link
							href='/tasks'
							className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
						>
							<ListTodo size={16} /> Vazifalar
						</Link>
						<Link
							href='/automation'
							className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700'
						>
							<Workflow size={16} /> Avtomatlashtirish
						</Link>
					</>
				}
			/>
			<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
				<StatCard
					label='Jami vazifalar'
					value='128'
					delta='+12.8%'
					icon={ListTodo}
					tone='blue'
				/>
				<StatCard
					label='Bajarilgan vazifalar'
					value='96'
					delta={`${Math.round((done / demoTasks.length) * 100)}% demo`}
					icon={CheckCircle2}
					tone='green'
				/>
				<StatCard
					label='Kechikkan vazifalar'
					value={String(overdue + 7)}
					delta='Diqqat talab qiladi'
					icon={Clock3}
					tone='amber'
				/>
				<StatCard
					label="Jamoa a'zolari"
					value={String(demoEmployees.length)}
					delta="4 yo'nalishda faol"
					icon={UsersRound}
					tone='violet'
				/>
			</div>
			<div className='mt-8 mb-4 flex items-end justify-between'>
				<div>
					<h2 className='text-lg font-bold text-slate-900 dark:text-white'>
						Yo'nalishlar bo'yicha
					</h2>
					<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
						Har bir bo'limning joriy ish holati
					</p>
				</div>
				<Link
					href='/reports'
					className='flex items-center gap-1 text-xs font-bold text-blue-600'
				>
					Hisobotlar <ArrowUpRight size={14} />
				</Link>
			</div>
			<DirectionGrid tasks={demoTasks} />
			<div className='mt-8 grid gap-5 2xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.8fr)]'>
				<TaskTable initialTasks={demoTasks} compact />
				<div className='space-y-5'>
					<div className='rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900'>
						<div className='flex items-center justify-between'>
							<div>
								<h2 className='font-bold text-slate-900 dark:text-white'>
									Samaradorlik
								</h2>
								<p className='mt-1 text-xs text-slate-500'>
									Haftalik natijalar
								</p>
							</div>
							<span className='rounded-lg bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950/50'>
								<TrendingUp size={18} />
							</span>
						</div>
						<div className='mt-6 flex items-end gap-3'>
							<span className='text-4xl font-extrabold text-slate-900 dark:text-white'>
								84.6%
							</span>
							<Badge tone='green'>+6.2%</Badge>
						</div>
						<div className='mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800'>
							<div className='h-full w-[84.6%] rounded-full bg-blue-600' />
						</div>
						<div className='mt-3 flex justify-between text-xs text-slate-400'>
							<span>Bajarilgan: 96</span>
							<span>Reja: 114</span>
						</div>
						<div className='mt-6 space-y-4'>
							{[
								["Marketing", 86],
								["Operatorlik", 92],
								["Buxgalteriya", 73],
							].map(([label, value]) => (
								<div key={label as string}>
									<div className='mb-2 flex justify-between text-xs'>
										<span className='font-medium text-slate-600 dark:text-slate-300'>
											{label}
										</span>
										<span className='font-bold text-slate-800 dark:text-white'>
											{value}%
										</span>
									</div>
									<div className='h-1.5 rounded-full bg-slate-100 dark:bg-slate-800'>
										<div
											className='h-full rounded-full bg-blue-500'
											style={{ width: `${value}%` }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
					<div className='rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white shadow-lg shadow-blue-600/15'>
						<div className='flex items-center gap-2 text-blue-100'>
							<Workflow size={18} />
							<span className='text-xs font-bold uppercase tracking-wider'>
								Smart workflow
							</span>
						</div>
						<h3 className='mt-4 text-xl font-bold'>
							Takroriy ishlarni avtomatlashtiring
						</h3>
						<p className='mt-2 text-sm leading-6 text-blue-100'>
							Lid kelishi, SLA eslatmalari va haftalik hisobotlarni bitta joydan
							sozlang.
						</p>
						<Link
							href='/automation'
							className='mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-50'
						>
							Workflow sozlash <ArrowUpRight size={15} />
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}
