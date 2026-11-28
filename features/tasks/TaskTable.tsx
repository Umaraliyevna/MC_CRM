"use client"
import { Badge } from "@/components/ui/Badge"
import { DIRECTIONS } from "@/lib/constants"
import type { CRMTask, TaskStatus } from "@/lib/types"
import {
	CalendarClock,
	CheckCircle2,
	Circle,
	Search,
	SquareArrowOutUpRight,
} from "lucide-react"
import { useMemo, useState } from "react"
const statusTone: Record<TaskStatus, "blue" | "green" | "red" | "amber"> = {
	Yangi: "blue",
	Jarayonda: "amber",
	Bajarildi: "green",
	Kechikdi: "red",
}
export function TaskTable({
	initialTasks,
	compact = false,
}: {
	initialTasks: CRMTask[]
	compact?: boolean
}) {
	const [tasks, setTasks] = useState(initialTasks)
	const [search, setSearch] = useState("")
	const [status, setStatus] = useState("Barchasi")
	const [direction, setDirection] = useState("Barchasi")
	const [showCreate, setShowCreate] = useState(false)
	const [title, setTitle] = useState("")
	const [assignee, setAssignee] = useState("Aziza Karimova")
	const [selectedDirection, setSelectedDirection] = useState(DIRECTIONS[0])
	const [due, setDue] = useState("2026-10-25T17:00")
	const filtered = useMemo(
		() =>
			tasks.filter(
				(t) =>
					(status === "Barchasi" || t.status === status) &&
					(direction === "Barchasi" || t.direction === direction) &&
					`${t.title} ${t.assignee} ${t.id}`
						.toLowerCase()
						.includes(search.toLowerCase()),
			),
		[tasks, status, direction, search],
	)
	const toggleDone = (id: string) =>
		setTasks((prev) =>
			prev.map((t) =>
				t.id === id
					? {
							...t,
							status: t.status === "Bajarildi" ? "Jarayonda" : "Bajarildi",
						}
					: t,
			),
		)
	const addTask = () => {
		if (!title.trim()) return
		setTasks((prev) => [
			{
				id: `TSK-${Math.floor(1050 + Math.random() * 900)}`,
				title,
				direction: selectedDirection,
				assignee,
				due,
				status: "Yangi",
				priority: "O'rta",
			},
			...prev,
		])
		setTitle("")
		setShowCreate(false)
	}
	return (
		<div className='overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900'>
			<div className='flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5 xl:flex-row xl:items-center xl:justify-between'>
				<div>
					<h2 className='font-bold text-slate-900 dark:text-white'>
						{compact ? "So'nggi vazifalar" : "Vazifalar ro'yxati"}
					</h2>
					<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
						{filtered.length} ta vazifa ko'rsatilmoqda
					</p>
				</div>
				<div className='flex flex-col gap-2 sm:flex-row sm:flex-wrap'>
					<div className='flex items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700'>
						<Search size={15} className='text-slate-400' />
						<input
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							placeholder='Vazifa qidirish...'
							className='w-full bg-transparent py-2 text-xs outline-none sm:w-36 dark:text-white'
						/>
					</div>
					<select
						value={status}
						onChange={(e) => setStatus(e.target.value)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
					>
						<option>Barchasi</option>
						<option>Yangi</option>
						<option>Jarayonda</option>
						<option>Bajarildi</option>
						<option>Kechikdi</option>
					</select>
					{!compact && (
						<select
							value={direction}
							onChange={(e) => setDirection(e.target.value)}
							className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
						>
							<option>Barchasi</option>
							{DIRECTIONS.map((d) => (
								<option key={d}>{d}</option>
							))}
						</select>
					)}
					<button
						onClick={() => setShowCreate((v) => !v)}
						className='rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700'
					>
						+ Yangi vazifa
					</button>
				</div>
			</div>
			{showCreate && (
				<div className='grid gap-3 border-b border-blue-100 bg-blue-50/60 p-4 dark:border-blue-950 dark:bg-blue-950/20 sm:grid-cols-2 lg:grid-cols-5'>
					<input
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder='Vazifa nomi'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<select
						value={selectedDirection}
						onChange={(e) =>
							setSelectedDirection(e.target.value as typeof selectedDirection)
						}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					>
						{DIRECTIONS.map((d) => (
							<option key={d}>{d}</option>
						))}
					</select>
					<input
						value={assignee}
						onChange={(e) => setAssignee(e.target.value)}
						placeholder="Mas'ul xodim"
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<input
						type='datetime-local'
						value={due}
						onChange={(e) => setDue(e.target.value)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<button
						onClick={addTask}
						className='rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white'
					>
						Saqlash
					</button>
				</div>
			)}
			<div className='overflow-x-auto'>
				<table className='w-full min-w-[760px] text-left'>
					<thead className='bg-slate-50/80 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:bg-slate-950/50'>
						<tr>
							<th className='px-5 py-3'>Vazifa</th>
							<th className='px-4 py-3'>Yo'nalish</th>
							<th className='px-4 py-3'>Mas'ul</th>
							<th className='px-4 py-3'>Muddat</th>
							<th className='px-4 py-3'>Holat</th>
							<th className='px-4 py-3'>Amal</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
						{filtered.slice(0, compact ? 5 : undefined).map((task) => (
							<tr
								key={task.id}
								className='transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
							>
								<td className='px-5 py-4'>
									<div className='flex items-start gap-3'>
										<button
											onClick={() => toggleDone(task.id)}
											aria-label='Vazifa holatini almashtirish'
											className={`mt-0.5 ${task.status === "Bajarildi" ? "text-emerald-500" : "text-slate-300 hover:text-blue-500"}`}
										>
											{task.status === "Bajarildi" ? (
												<CheckCircle2 size={18} />
											) : (
												<Circle size={18} />
											)}
										</button>
										<div>
											<p
												className={`text-sm font-semibold ${task.status === "Bajarildi" ? "text-slate-400 line-through" : "text-slate-800 dark:text-slate-100"}`}
											>
												{task.title}
											</p>
											<p className='mt-1 text-[10px] text-slate-400'>
												{task.id}
												{task.checklistRequired && (
													<span className='ml-2 text-amber-600'>
														· Checklist talab qilinadi
													</span>
												)}
											</p>
										</div>
									</div>
								</td>
								<td className='px-4 py-4 text-xs text-slate-500 dark:text-slate-400'>
									{task.direction}
								</td>
								<td className='px-4 py-4'>
									<div className='flex items-center gap-2'>
										<span className='flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300'>
											{task.assignee
												.split(" ")
												.map((x) => x[0])
												.join("")}
										</span>
										<span className='text-xs font-medium text-slate-700 dark:text-slate-300'>
											{task.assignee}
										</span>
									</div>
								</td>
								<td className='px-4 py-4'>
									<span className='flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400'>
										<CalendarClock size={14} />
										{new Date(task.due).toLocaleDateString("uz-UZ", {
											day: "2-digit",
											month: "short",
										})}
									</span>
									<p className='mt-1 pl-5 text-[10px] text-slate-400'>
										{new Date(task.due).toLocaleTimeString("uz-UZ", {
											hour: "2-digit",
											minute: "2-digit",
										})}
									</p>
								</td>
								<td className='px-4 py-4'>
									<Badge tone={statusTone[task.status]}>{task.status}</Badge>
								</td>
								<td className='px-4 py-4'>
									<button
										onClick={() => toggleDone(task.id)}
										className='rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800'
										title='Holatni almashtirish'
									>
										<SquareArrowOutUpRight size={15} />
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{filtered.length === 0 && (
				<div className='p-10 text-center text-sm text-slate-400'>
					Mos vazifalar topilmadi.
				</div>
			)}
			{compact && (
				<div className='border-t border-slate-100 p-3 text-center dark:border-slate-800'>
					<a
						href='/tasks'
						className='text-xs font-bold text-blue-600 hover:text-blue-700'
					>
						Barcha vazifalarni ko'rish →
					</a>
				</div>
			)}
		</div>
	)
}
