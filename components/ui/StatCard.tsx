import type { LucideIcon } from "lucide-react"
export function StatCard({
	label,
	value,
	delta,
	icon: Icon,
	tone = "blue",
}: {
	label: string
	value: string
	delta: string
	icon: LucideIcon
	tone?: "blue" | "green" | "amber" | "violet"
}) {
	const colors = {
		blue: "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300",
		green:
			"bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300",
		amber:
			"bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300",
		violet:
			"bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300",
	}
	return (
		<div className='rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900'>
			<div className='flex items-start justify-between'>
				<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
					{label}
				</p>
				<span className={`rounded-xl p-2.5 ${colors[tone]}`}>
					<Icon size={19} />
				</span>
			</div>
			<div className='mt-4 flex items-end justify-between gap-2'>
				<p className='text-3xl font-bold tracking-tight text-slate-900 dark:text-white'>
					{value}
				</p>
				<span className='text-xs font-semibold text-emerald-600'>{delta}</span>
			</div>
		</div>
	)
}
