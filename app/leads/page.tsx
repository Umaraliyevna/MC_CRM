"use client"
import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import { demoLeads } from "@/lib/demo-data"
import { Download, Phone, Plus, Search, UserRound } from "lucide-react"
import { useMemo, useState } from "react"
export default function LeadsPage() {
	const [leads, setLeads] = useState(demoLeads)
	const [query, setQuery] = useState("")
	const [source, setSource] = useState("Barcha manbalar")
	const [status, setStatus] = useState("Barcha holatlar")
	const [showAdd, setShowAdd] = useState(false)
	const [name, setName] = useState("")
	const [phone, setPhone] = useState("")
	const filtered = useMemo(
		() =>
			leads.filter(
				(l) =>
					(source === "Barcha manbalar" || l.source === source) &&
					(status === "Barcha holatlar" || l.status === status) &&
					`${l.name} ${l.phone} ${l.id}`
						.toLowerCase()
						.includes(query.toLowerCase()),
			),
		[leads, query, source, status],
	)
	const addLead = () => {
		if (!name.trim() || !phone.trim()) return
		setLeads((p) => [
			{
				id: `LD-${Math.floor(2400 + Math.random() * 500)}`,
				name,
				phone,
				source: "Sayt",
				status: "Yangi",
				owner: "Tayinlanmagan",
				createdAt: "Hozirgina",
			},
			...p,
		])
		setName("")
		setPhone("")
		setShowAdd(false)
	}
	const tones: Record<string, "blue" | "green" | "red" | "amber"> = {
		Yangi: "blue",
		"Bog'lanildi": "amber",
		Mijoz: "green",
		"Yo'qotildi": "red",
	}
	return (
		<>
			<PageHeader
				eyebrow='Marketing va savdo'
				title='Lidlar'
				description="Sayt, Telegram va telefon orqali kelgan murojaatlarni saralang, mas'ul xodim va holatni kuzating."
				action={
					<>
						<button className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'>
							<Download size={16} /> Eksport
						</button>
						<button
							onClick={() => setShowAdd((v) => !v)}
							className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white'
						>
							<Plus size={16} /> Yangi lid
						</button>
					</>
				}
			/>
			<div className='mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
				{[
					{ label: "Jami lidlar", value: leads.length },
					{
						label: "Yangi",
						value: leads.filter((l) => l.status === "Yangi").length,
					},
					{
						label: "Mijozga aylangan",
						value: leads.filter((l) => l.status === "Mijoz").length,
					},
					{
						label: "Konversiya",
						value: `${Math.round((leads.filter((l) => l.status === "Mijoz").length / Math.max(leads.length, 1)) * 100)}%`,
					},
				].map((x, i) => (
					<div
						key={x.label}
						className='rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
					>
						<p className='text-xs text-slate-500'>{x.label}</p>
						<p
							className={`mt-2 text-2xl font-bold ${i === 2 ? "text-emerald-600" : "text-slate-900 dark:text-white"}`}
						>
							{x.value}
						</p>
					</div>
				))}
			</div>
			{showAdd && (
				<div className='mb-5 grid gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 dark:border-blue-950 dark:bg-blue-950/20 sm:grid-cols-[1fr_1fr_auto]'>
					<input
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder='Mijoz ismi'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<input
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
						placeholder='+998...'
						className='rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<button
						onClick={addLead}
						className='rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white'
					>
						Saqlash
					</button>
				</div>
			)}
			<div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900'>
				<div className='flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 md:flex-row md:items-center'>
					<div className='flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700'>
						<Search size={15} className='text-slate-400' />
						<input
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder='Ism, telefon yoki ID...'
							className='w-full bg-transparent py-2.5 text-sm outline-none dark:text-white'
						/>
					</div>
					<select
						value={source}
						onChange={(e) => setSource(e.target.value)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					>
						<option>Barcha manbalar</option>
						<option>Sayt</option>
						<option>Telegram</option>
						<option>Telefon</option>
					</select>
					<select
						value={status}
						onChange={(e) => setStatus(e.target.value)}
						className='rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					>
						<option>Barcha holatlar</option>
						<option>Yangi</option>
						<option>Bog'lanildi</option>
						<option>Mijoz</option>
						<option>Yo'qotildi</option>
					</select>
				</div>
				<div className='overflow-x-auto'>
					<table className='w-full min-w-[760px] text-left'>
						<thead className='bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-950/50'>
							<tr>
								{[
									"Mijoz",
									"Manba",
									"Mas'ul xodim",
									"Qo'shilgan vaqt",
									"Holat",
									"Aloqa",
								].map((x) => (
									<th key={x} className='px-5 py-3'>
										{x}
									</th>
								))}
							</tr>
						</thead>
						<tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
							{filtered.map((lead) => (
								<tr
									key={lead.id}
									className='hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
								>
									<td className='px-5 py-4'>
										<div className='flex items-center gap-3'>
											<span className='flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60'>
												<UserRound size={17} />
											</span>
											<div>
												<p className='text-sm font-bold text-slate-800 dark:text-white'>
													{lead.name}
												</p>
												<p className='mt-1 text-[10px] text-slate-400'>
													{lead.id} · {lead.phone}
												</p>
											</div>
										</div>
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{lead.source}
									</td>
									<td className='px-5 py-4 text-xs text-slate-600 dark:text-slate-300'>
										{lead.owner}
									</td>
									<td className='px-5 py-4 text-xs text-slate-500'>
										{lead.createdAt}
									</td>
									<td className='px-5 py-4'>
										<Badge tone={tones[lead.status]}>{lead.status}</Badge>
									</td>
									<td className='px-5 py-4'>
										<a
											href={`tel:${lead.phone}`}
											className='inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
										>
											<Phone size={13} /> Qo'ng'iroq
										</a>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				{filtered.length === 0 && (
					<p className='p-10 text-center text-sm text-slate-400'>
						Filtr bo'yicha lid topilmadi.
					</p>
				)}
			</div>
		</>
	)
}
