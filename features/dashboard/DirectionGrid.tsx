import { DIRECTIONS, DIRECTION_META } from "@/lib/constants"
import type { CRMTask } from "@/lib/types"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
export function DirectionGrid({ tasks }: { tasks: CRMTask[] }) {
	return (
		<div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-5'>
			{DIRECTIONS.map((dir) => {
				const items = tasks.filter((t) => t.direction === dir)
				const open = items.filter((t) => t.status !== "Bajarildi").length
				const late = items.filter((t) => t.status === "Kechikdi").length
				return (
					<Link
						href={`/directions/${encodeURIComponent(dir)}`}
						key={dir}
						className='group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900'
					>
						<div className='flex items-start justify-between'>
							<span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'>
								{(() => {
									const Icon = DIRECTION_META[dir].icon
									return <Icon size={16} strokeWidth={2} />
								})()}
							</span>
							<ArrowUpRight
								size={16}
								className='text-slate-300 transition group-hover:text-blue-600'
							/>
						</div>
						<h3 className='mt-4 text-sm font-bold text-slate-800 dark:text-slate-100'>
							{dir}
						</h3>
						<p className='mt-1 line-clamp-1 text-[11px] text-slate-400'>
							{DIRECTION_META[dir].description}
						</p>
						<div className='mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800'>
							<span className='text-xs text-slate-500'>
								<b className='text-slate-800 dark:text-slate-200'>{open}</b>{" "}
								ochiq vazifa
							</span>
							{late > 0 ? (
								<span className='rounded-full bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600 dark:bg-red-950/50'>
									{late} kechikkan
								</span>
							) : (
								<span className='text-[10px] font-semibold text-emerald-600'>
									Muddat nazoratda
								</span>
							)}
						</div>
					</Link>
				)
			})}
		</div>
	)
}
