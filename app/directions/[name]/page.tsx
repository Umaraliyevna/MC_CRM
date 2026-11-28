import { PageHeader } from "@/components/ui/PageHeader"
import { StatCard } from "@/components/ui/StatCard"
import { TaskTable } from "@/features/tasks/TaskTable"
import { DIRECTIONS, DIRECTION_META } from "@/lib/constants"
import { demoTasks } from "@/lib/demo-data"
import {
	ArrowUpRight,
	CalendarDays,
	CheckCircle2,
	Clock3,
	ListChecks,
} from "lucide-react"
import { notFound } from "next/navigation"
export function generateStaticParams() {
	return DIRECTIONS.map((name) => ({ name: encodeURIComponent(name) }))
}
export default async function DirectionPage({
	params,
}: {
	params: Promise<{ name: string }>
}) {
	const raw = (await params).name
	const name = decodeURIComponent(raw)
	if (!DIRECTIONS.includes(name as (typeof DIRECTIONS)[number])) notFound()
	const dir = name as (typeof DIRECTIONS)[number]
	const tasks = demoTasks.filter((t) => t.direction === dir)
	const meta = DIRECTION_META[dir]
	return (
		<>
			<PageHeader
				eyebrow="Yo'nalishlar / Bo'lim"
				title={`${meta.icon} ${dir}`}
				description={meta.description}
			/>
			<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
				<StatCard
					label='Jami vazifalar'
					value={String(tasks.length)}
					delta="Bo'lim bo'yicha"
					icon={ListChecks}
				/>
				<StatCard
					label='Bajarilgan'
					value={String(tasks.filter((t) => t.status === "Bajarildi").length)}
					delta='Yakunlangan'
					icon={CheckCircle2}
					tone='green'
				/>
				<StatCard
					label='Jarayonda'
					value={String(tasks.filter((t) => t.status === "Jarayonda").length)}
					delta='Faol ishlar'
					icon={CalendarDays}
					tone='violet'
				/>
				<StatCard
					label='Kechikkan'
					value={String(tasks.filter((t) => t.status === "Kechikdi").length)}
					delta='Tekshirish kerak'
					icon={Clock3}
					tone='amber'
				/>
			</div>
			<div className='mt-7'>
				<TaskTable initialTasks={tasks} />
			</div>
			{dir === "Marketing" && (
				<section className='mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
					<h2 className='font-bold text-slate-900 dark:text-white'>
						Marketing ish maydoni
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						Lidlar, manbalar va konversiyalarni boshqarish.
					</p>
					<a
						href='/leads'
						className='mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600'
					>
						Lidlar sahifasiga o'tish <ArrowUpRight size={15} />
					</a>
				</section>
			)}
			{dir === "Operatorlik" && (
				<section className='mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
					<h2 className='font-bold text-slate-900 dark:text-white'>
						Qo'ng'iroqlar markazi
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						Kiruvchi va chiquvchi qo'ng'iroqlar ro'yxati.
					</p>
					<a
						href='/calls'
						className='mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600'
					>
						Qo'ng'iroqlarni ko'rish <ArrowUpRight size={15} />
					</a>
				</section>
			)}
		</>
	)
}
