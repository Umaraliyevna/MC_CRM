"use client"
import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import {
	ArrowDownLeft,
	ArrowUpRight,
	CalendarClock,
	PhoneCall,
	Search,
} from "lucide-react"
import { useState } from "react"
const seed = [
	{
		id: "CALL-901",
		name: "Dilshod Ahmedov",
		phone: "+998 90 111 22 33",
		type: "Chiquvchi",
		time: "09:45",
		duration: "04:12",
		result: "Bog'lanildi",
		employee: "Jasur Rasulov",
	},
	{
		id: "CALL-900",
		name: "Malika Sobirova",
		phone: "+998 93 222 33 44",
		type: "Kiruvchi",
		time: "09:22",
		duration: "02:48",
		result: "Qayta qo'ng'iroq",
		employee: "Aziza Karimova",
	},
	{
		id: "CALL-899",
		name: "Sardor Qodirov",
		phone: "+998 99 333 44 55",
		type: "Chiquvchi",
		time: "08:57",
		duration: "06:03",
		result: "Muvaffaqiyatli",
		employee: "Jasur Rasulov",
	},
	{
		id: "CALL-898",
		name: "Noma'lum raqam",
		phone: "+998 95 000 00 00",
		type: "Kiruvchi",
		time: "08:31",
		duration: "00:00",
		result: "Javobsiz",
		employee: "Jasur Rasulov",
	},
]
export default function CallsPage() {
	const [filter, setFilter] = useState("Barchasi")
	const [q, setQ] = useState("")
	const calls = seed.filter(
		(c) =>
			(filter === "Barchasi" || c.type === filter) &&
			`${c.name} ${c.phone}`.toLowerCase().includes(q.toLowerCase()),
	)
	return (
		<>
			<PageHeader
				eyebrow='Operatorlik'
				title="Qo'ng'iroqlar"
				description="Kiruvchi va chiquvchi qo'ng'iroqlar, davomiylik hamda natijalarni nazorat qiling."
				action={
					<button className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white'>
						<PhoneCall size={16} /> Qo'ng'iroq qilish
					</button>
				}
			/>
			<div className='grid gap-4 sm:grid-cols-3'>
				{[
					{ label: "Bugungi qo'ng'iroqlar", value: "48", icon: PhoneCall },
					{ label: "Muvaffaqiyatli", value: "36", icon: ArrowUpRight },
					{ label: "Qayta qo'ng'iroq", value: "7", icon: CalendarClock },
				].map((x, i) => (
					<div
						key={x.label}
						className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
					>
						<div className='flex items-center justify-between'>
							<p className='text-sm text-slate-500'>{x.label}</p>
							<x.icon
								size={18}
								className={i === 1 ? "text-emerald-600" : "text-blue-600"}
							/>
						</div>
						<p className='mt-3 text-3xl font-bold text-slate-900 dark:text-white'>
							{x.value}
						</p>
					</div>
				))}
			</div>
			<div className='mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900'>
				<div className='flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:flex-row'>
					<div className='flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700'>
						<Search size={15} className='text-slate-400' />
						<input
							value={q}
							onChange={(e) => setQ(e.target.value)}
							placeholder='Mijoz yoki telefon...'
							className='w-full bg-transparent py-2 text-sm outline-none dark:text-white'
						/>
					</div>
					<div className='flex gap-2'>
						{["Barchasi", "Kiruvchi", "Chiquvchi"].map((x) => (
							<button
								key={x}
								onClick={() => setFilter(x)}
								className={`rounded-xl px-3 py-2 text-xs font-semibold ${filter === x ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}
							>
								{x}
							</button>
						))}
					</div>
				</div>
				<div className='overflow-x-auto'>
					<table className='w-full min-w-[700px] text-left'>
						<thead className='bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-950/50'>
							<tr>
								{[
									"Mijoz",
									"Yo'nalish",
									"Vaqt",
									"Davomiylik",
									"Natija",
									"Mas'ul",
								].map((x) => (
									<th key={x} className='px-5 py-3'>
										{x}
									</th>
								))}
							</tr>
						</thead>
						<tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
							{calls.map((c) => (
								<tr key={c.id}>
									<td className='px-5 py-4'>
										<p className='text-sm font-bold text-slate-800 dark:text-white'>
											{c.name}
										</p>
										<p className='mt-1 text-xs text-slate-400'>{c.phone}</p>
									</td>
									<td className='px-5 py-4'>
										<span className='inline-flex items-center gap-2 text-xs text-slate-500'>
											{c.type === "Kiruvchi" ? (
												<ArrowDownLeft size={15} className='text-emerald-600' />
											) : (
												<ArrowUpRight size={15} className='text-blue-600' />
											)}
											{c.type}
										</span>
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>{c.time}</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{c.duration}
									</td>
									<td className='px-5 py-4'>
										<Badge
											tone={
												c.result === "Muvaffaqiyatli" ||
												c.result === "Bog'lanildi"
													? "green"
													: c.result === "Javobsiz"
														? "red"
														: "amber"
											}
										>
											{c.result}
										</Badge>
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{c.employee}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</>
	)
}
