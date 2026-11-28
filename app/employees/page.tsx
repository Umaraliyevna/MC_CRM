"use client"
import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import { DIRECTIONS } from "@/lib/constants"
import { demoEmployees } from "@/lib/demo-data"
import type { Employee } from "@/lib/types"
import { BookOpen, Plus, Search } from "lucide-react"
import { useMemo, useState } from "react"
export default function EmployeesPage() {
	const [employees, setEmployees] = useState(demoEmployees)
	const [q, setQ] = useState("")
	const [direction, setDirection] = useState("Barcha yo'nalishlar")
	const [showAdd, setShowAdd] = useState(false)
	const [firstName, setFirstName] = useState("")
	const [lastName, setLastName] = useState("")
	const [age, setAge] = useState("25")
	const [phone, setPhone] = useState("")
	const [dir, setDir] = useState(DIRECTIONS[0])
	const filtered = useMemo(
		() =>
			employees.filter(
				(e) =>
					(direction === "Barcha yo'nalishlar" || e.direction === direction) &&
					`${e.firstName} ${e.lastName} ${e.phone} ${e.role}`
						.toLowerCase()
						.includes(q.toLowerCase()),
			),
		[employees, q, direction],
	)
	const add = () => {
		if (!firstName.trim() || !lastName.trim()) return
		const item: Employee = {
			id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
			firstName,
			lastName,
			age: Number(age) || 18,
			direction: dir,
			role: "Xodim",
			phone: phone || "Kiritilmagan",
			status: "Faol",
		}
		setEmployees((p) => [item, ...p])
		setFirstName("")
		setLastName("")
		setAge("25")
		setPhone("")
		setShowAdd(false)
	}
	return (
		<>
			<PageHeader
				eyebrow='Jamoa va ichki jarayonlar'
				title='Xodimlar'
				description="Xodimlarning ism-familiyasi, yoshi, yo'nalishi va aloqa ma'lumotlarini boshqaring."
				action={
					<>
						<a
							href='/handbook'
							className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
						>
							<BookOpen size={16} /> Qo'llanma
						</a>
						<button
							onClick={() => setShowAdd((v) => !v)}
							className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white'
						>
							<Plus size={16} /> Xodim qo'shish
						</button>
					</>
				}
			/>
			<div className='mb-5 grid gap-3 sm:grid-cols-3'>
				{[
					{ label: "Jami xodim", value: employees.length },
					{
						label: "Faol",
						value: employees.filter((e) => e.status === "Faol").length,
					},
					{ label: "Yo'nalishlar", value: DIRECTIONS.length },
				].map((x) => (
					<div
						key={x.label}
						className='rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
					>
						<p className='text-xs text-slate-500'>{x.label}</p>
						<p className='mt-2 text-2xl font-bold text-slate-900 dark:text-white'>
							{x.value}
						</p>
					</div>
				))}
			</div>
			{showAdd && (
				<div className='mb-5 grid gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-950 dark:bg-blue-950/20 sm:grid-cols-2 lg:grid-cols-5'>
					<input
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
						placeholder='Ism'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<input
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
						placeholder='Familiya'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<input
						type='number'
						value={age}
						onChange={(e) => setAge(e.target.value)}
						placeholder='Yosh'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<select
						value={dir}
						onChange={(e) => setDir(e.target.value as typeof dir)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					>
						{DIRECTIONS.map((d) => (
							<option key={d}>{d}</option>
						))}
					</select>
					<button
						onClick={add}
						className='rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white'
					>
						Saqlash
					</button>
					<input
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
						placeholder='Telefon (ixtiyoriy)'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
				</div>
			)}
			<div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900'>
				<div className='flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:flex-row'>
					<div className='flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700'>
						<Search size={15} className='text-slate-400' />
						<input
							value={q}
							onChange={(e) => setQ(e.target.value)}
							placeholder='Xodim qidirish...'
							className='w-full bg-transparent py-2 text-sm outline-none dark:text-white'
						/>
					</div>
					<select
						value={direction}
						onChange={(e) => setDirection(e.target.value)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					>
						<option>Barcha yo'nalishlar</option>
						{DIRECTIONS.map((d) => (
							<option key={d}>{d}</option>
						))}
					</select>
				</div>
				<div className='overflow-x-auto'>
					<table className='w-full min-w-[720px] text-left'>
						<thead className='bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-950/50'>
							<tr>
								{[
									"Xodim",
									"Lavozim",
									"Yosh",
									"Yo'nalish",
									"Telefon",
									"Holat",
								].map((x) => (
									<th key={x} className='px-5 py-3'>
										{x}
									</th>
								))}
							</tr>
						</thead>
						<tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
							{filtered.map((e) => (
								<tr
									key={e.id}
									className='hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
								>
									<td className='px-5 py-4'>
										<div className='flex items-center gap-3'>
											<span className='flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'>
												{e.firstName[0]}
												{e.lastName[0]}
											</span>
											<div>
												<p className='text-sm font-bold text-slate-800 dark:text-white'>
													{e.firstName} {e.lastName}
												</p>
												<p className='mt-1 text-[10px] text-slate-400'>
													{e.id}
												</p>
											</div>
										</div>
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>{e.role}</td>
									<td className='px-5 py-4 text-sm text-slate-600 dark:text-slate-300'>
										{e.age}
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{e.direction}
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{e.phone}
									</td>
									<td className='px-5 py-4'>
										<Badge tone={e.status === "Faol" ? "green" : "amber"}>
											{e.status}
										</Badge>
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
