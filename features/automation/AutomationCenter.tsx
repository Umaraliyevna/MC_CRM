"use client"
import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import {
	BellRing,
	Check,
	Clock3,
	GitBranch,
	Plus,
	RefreshCw,
	Settings2,
	ShieldAlert,
	Smartphone,
	ToggleLeft,
	ToggleRight,
	Workflow,
	Zap,
} from "lucide-react"
import { useState } from "react"
const seedRules = [
	{
		id: "WF-001",
		name: "Yangi lidga avtomatik qo'ng'iroq vazifasi",
		trigger: "Sayt yoki Telegramdan yangi lid",
		action: "15 daqiqa ichida qo'ng'iroq",
		assignment: "Round-robin",
		enabled: true,
	},
	{
		id: "WF-002",
		name: "SLA eslatmasi",
		trigger: "Vazifa muddati yaqinlashdi",
		action: "Telegram / SMS eslatmasi",
		assignment: "Mas'ul xodim",
		enabled: true,
	},
	{
		id: "WF-003",
		name: "Kechikkan vazifani eskalatsiya qilish",
		trigger: "SLA buzilganidan 30 daqiqa o'tdi",
		action: "ROP / team lead'ga qayta tayinlash",
		assignment: "Workload-based",
		enabled: true,
	},
	{
		id: "WF-004",
		name: "To'lov tasdiqlanganda omborga vazifa",
		trigger: "Click / Payme webhook: Paid",
		action: "Yetkazib berish vazifasini yaratish",
		assignment: "Ombor jamoasi",
		enabled: false,
	},
]
export function AutomationCenter() {
	const [tab, setTab] = useState("Umumiy")
	const [rules, setRules] = useState(seedRules)
	const [strategy, setStrategy] = useState("Round-robin")
	const [sla, setSla] = useState("15")
	const [escalation, setEscalation] = useState("30")
	const [sms, setSms] = useState(true)
	const [telegram, setTelegram] = useState(true)
	const [email, setEmail] = useState(false)
	const [toast, setToast] = useState("")
	const [showCreate, setShowCreate] = useState(false)
	const [newName, setNewName] = useState("")
	const [events, setEvents] = useState([
		{
			id: 1,
			title: "Yangi lid uchun vazifa yaratildi",
			detail: "LD-2305 · Operatorlik · 15 daqiqa SLA",
			time: "Hozirgina",
			tone: "blue",
		},
		{
			id: 2,
			title: "SLA eslatmasi yuborildi",
			detail: "TSK-1042 · Telegram",
			time: "12 daqiqa oldin",
			tone: "amber",
		},
		{
			id: 3,
			title: "To'lov webhook kutilyapti",
			detail: "Click / Payme · demo muhit",
			time: "35 daqiqa oldin",
			tone: "gray",
		},
	])
	const notify = (s: string) => {
		setToast(s)
		setTimeout(() => setToast(""), 3500)
	}
	const simulate = () => {
		setEvents((p) => [
			{
				id: Date.now(),
				title: "Yangi lid uchun vazifa yaratildi",
				detail: `LD-${Math.floor(2300 + Math.random() * 600)} · ${strategy} · ${sla} daqiqa SLA`,
				time: "Hozirgina",
				tone: "green",
			},
			...p,
		])
		notify("Demo lid yaratildi va vazifa navbatga qo'shildi.")
	}
	const tabs = [
		"Umumiy",
		"Workflow qoidalari",
		"SLA va eskalatsiya",
		"Bildirishnomalar",
	]
	return (
		<div>
			<PageHeader
				eyebrow='Workflow engine'
				title='Avtomatlashtirish'
				description='Lidlarni taqsimlash, SLA taymerlari, eskalatsiya va bildirishnoma qoidalarini boshqaring.'
				action={
					<button
						onClick={() => setShowCreate((v) => !v)}
						className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white'
					>
						<Plus size={16} /> Qoida yaratish
					</button>
				}
			/>
			{toast && (
				<div className='mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'>
					{toast}
				</div>
			)}
			{showCreate && (
				<div className='mb-5 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:flex-row dark:border-blue-950 dark:bg-blue-950/20'>
					<input
						value={newName}
						onChange={(e) => setNewName(e.target.value)}
						placeholder='Workflow nomi'
						className='flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white'
					/>
					<button
						onClick={() => {
							if (newName.trim()) {
								setRules((p) => [
									{
										id: `WF-${String(p.length + 1).padStart(3, "0")}`,
										name: newName,
										trigger: "Qo'lda sozlanadi",
										action: "Keyinroq sozlanadi",
										assignment: strategy,
										enabled: true,
									},
									...p,
								])
								setNewName("")
								setShowCreate(false)
								notify("Yangi qoida demo ro'yxatga qo'shildi.")
							}
						}}
						className='rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white'
					>
						Yaratish
					</button>
				</div>
			)}
			<div className='mb-6 flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900'>
				{tabs.map((t) => (
					<button
						key={t}
						onClick={() => setTab(t)}
						className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold transition ${tab === t ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
					>
						{t}
					</button>
				))}
			</div>
			{tab === "Umumiy" && (
				<>
					<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
						{[
							{
								label: "Faol workflow",
								value: rules.filter((r) => r.enabled).length,
								icon: Workflow,
								tone: "blue",
							},
							{
								label: "Vazifalar avtomatik yaratildi",
								value: "246",
								icon: Zap,
								tone: "green",
							},
							{
								label: "SLA ogohlantirishlari",
								value: "18",
								icon: BellRing,
								tone: "amber",
							},
							{
								label: "Eskalatsiya",
								value: "6",
								icon: ShieldAlert,
								tone: "violet",
							},
						].map((s, i) => (
							<div
								key={s.label}
								className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
							>
								<div className='flex items-center justify-between'>
									<span className='text-xs text-slate-500'>{s.label}</span>
									<s.icon
										size={18}
										className={
											[
												"text-blue-600",
												"text-emerald-600",
												"text-amber-600",
												"text-violet-600",
											][i]
										}
									/>
								</div>
								<p className='mt-4 text-3xl font-bold text-slate-900 dark:text-white'>
									{s.value}
								</p>
								<p className='mt-2 text-[10px] text-slate-400'>
									Demo ko'rsatkichlari
								</p>
							</div>
						))}
					</div>
					<div className='mt-6 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]'>
						<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
							<div className='flex items-center justify-between'>
								<div>
									<h2 className='font-bold text-slate-900 dark:text-white'>
										Workflow qoidalari
									</h2>
									<p className='mt-1 text-xs text-slate-500'>
										Trigger → shart → bajariladigan amal
									</p>
								</div>
								<button
									onClick={() => setTab("Workflow qoidalari")}
									className='text-xs font-bold text-blue-600'
								>
									Barchasi →
								</button>
							</div>
							<div className='mt-4 space-y-3'>
								{rules.slice(0, 4).map((r) => (
									<div
										key={r.id}
										className='flex items-start gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800'
									>
										<span className='rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950/60'>
											<GitBranch size={17} />
										</span>
										<div className='min-w-0 flex-1'>
											<p className='text-sm font-bold text-slate-800 dark:text-white'>
												{r.name}
											</p>
											<p className='mt-1 text-xs text-slate-400'>{r.trigger}</p>
										</div>
										<Badge tone={r.enabled ? "green" : "gray"}>
											{r.enabled ? "Faol" : "O'chiq"}
										</Badge>
									</div>
								))}
							</div>
						</div>
						<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
							<div className='flex items-center justify-between'>
								<div>
									<h2 className='font-bold text-slate-900 dark:text-white'>
										Lid taqsimlash
									</h2>
									<p className='mt-1 text-xs text-slate-500'>
										Yangi lid kelganda mas'ulni tanlash
									</p>
								</div>
								<span className='rounded-lg bg-violet-50 p-2 text-violet-600 dark:bg-violet-950/60'>
									<RefreshCw size={18} />
								</span>
							</div>
							<label className='mt-5 block text-xs font-semibold text-slate-500'>
								Taqsimlash strategiyasi
							</label>
							<select
								value={strategy}
								onChange={(e) => setStrategy(e.target.value)}
								className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white'
							>
								<option>Round-robin</option>
								<option>Workload-based</option>
							</select>
							<p className='mt-3 text-xs leading-5 text-slate-400'>
								{strategy === "Round-robin"
									? "Lidlar xodimlarga navbat bilan teng taqsimlanadi."
									: "Eng kam ochiq vazifasi bor xodimga yangi lid tayinlanadi."}
							</p>
							<button
								onClick={simulate}
								className='mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700'
							>
								<Zap size={16} /> Demo lid yaratish
							</button>
						</div>
					</div>
					<div className='mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
						<h2 className='font-bold text-slate-900 dark:text-white'>
							Oxirgi hodisalar
						</h2>
						<div className='mt-4 grid gap-3 md:grid-cols-3'>
							{events.slice(0, 6).map((e) => (
								<div
									key={e.id}
									className='rounded-xl bg-slate-50 p-4 dark:bg-slate-950/50'
								>
									<p className='text-sm font-bold text-slate-800 dark:text-slate-200'>
										{e.title}
									</p>
									<p className='mt-2 text-xs text-slate-500'>{e.detail}</p>
									<p className='mt-3 text-[10px] text-slate-400'>{e.time}</p>
								</div>
							))}
						</div>
					</div>
				</>
			)}
			{tab === "Workflow qoidalari" && (
				<div className='space-y-3'>
					{rules.map((r) => (
						<div
							key={r.id}
							className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'
						>
							<div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
								<span className='flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60'>
									<GitBranch size={20} />
								</span>
								<div className='min-w-0 flex-1'>
									<div className='flex flex-wrap items-center gap-2'>
										<h3 className='font-bold text-slate-900 dark:text-white'>
											{r.name}
										</h3>
										<Badge tone={r.enabled ? "green" : "gray"}>
											{r.enabled ? "Faol" : "O'chiq"}
										</Badge>
									</div>
									<p className='mt-2 text-xs text-slate-500'>
										Trigger: {r.trigger}
									</p>
									<p className='mt-1 text-xs text-slate-500'>
										Amal: {r.action} · Taqsimlash: {r.assignment}
									</p>
								</div>
								<button
									onClick={() =>
										setRules((p) =>
											p.map((x) =>
												x.id === r.id ? { ...x, enabled: !x.enabled } : x,
											),
										)
									}
									className={`inline-flex items-center gap-2 self-start rounded-xl px-3 py-2 text-xs font-bold ${r.enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"} dark:bg-slate-800`}
								>
									{r.enabled ? (
										<ToggleRight size={18} />
									) : (
										<ToggleLeft size={18} />
									)}{" "}
									{r.enabled ? "O'chirish" : "Yoqish"}
								</button>
							</div>
						</div>
					))}
				</div>
			)}
			{tab === "SLA va eskalatsiya" && (
				<div className='grid gap-5 lg:grid-cols-2'>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'>
						<span className='rounded-xl bg-amber-50 p-3 text-amber-600 inline-flex'>
							<Clock3 size={22} />
						</span>
						<h2 className='mt-4 text-lg font-bold text-slate-900 dark:text-white'>
							SLA taymeri
						</h2>
						<p className='mt-2 text-sm leading-6 text-slate-500'>
							Masalan, yangi lidga 15 daqiqa ichida qo'ng'iroq qilish kerak.
							Muddat yaqinlashsa, xodimga eslatma yuboriladi.
						</p>
						<label className='mt-5 block text-xs font-bold text-slate-500'>
							Birinchi vazifa SLA (daqiqa)
						</label>
						<input
							type='number'
							min='1'
							value={sla}
							onChange={(e) => setSla(e.target.value)}
							className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white'
						/>
						<label className='mt-4 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300'>
							<input
								type='checkbox'
								defaultChecked
								className='h-4 w-4 accent-blue-600'
							/>{" "}
							Muddat tugashidan oldin eslatish
						</label>
					</div>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'>
						<span className='inline-flex rounded-xl bg-red-50 p-3 text-red-600 dark:bg-red-950/50'>
							<ShieldAlert size={22} />
						</span>
						<h2 className='mt-4 text-lg font-bold text-slate-900 dark:text-white'>
							Eskalatsiya
						</h2>
						<p className='mt-2 text-sm leading-6 text-slate-500'>
							Vazifa kechiksa, belgilangan vaqtdan keyin ROP yoki team lead'ga
							qayta tayinlanadi.
						</p>
						<label className='mt-5 block text-xs font-bold text-slate-500'>
							SLA buzilgandan keyin (daqiqa)
						</label>
						<input
							type='number'
							min='1'
							value={escalation}
							onChange={(e) => setEscalation(e.target.value)}
							className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white'
						/>
						<label className='mt-4 block text-xs font-bold text-slate-500'>
							Eskalatsiya oluvchisi
						</label>
						<select className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white'>
							<option>ROP / Team lead</option>
							<option>CRM egasi</option>
							<option>Yo'nalish rahbari</option>
						</select>
						<button
							onClick={() =>
								notify(
									`Demo sozlamalar saqlandi: SLA ${sla} daqiqa, eskalatsiya ${escalation} daqiqa.`,
								)
							}
							className='mt-5 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white'
						>
							Sozlamalarni saqlash
						</button>
					</div>
					<div className='rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200 lg:col-span-2'>
						Muhim: haqiqiy SLA taymeri uchun server scheduler/queue kerak.
						Brauzer yopiq bo'lsa ham ishlashi uchun tekshiruv backendda
						bajariladi.
					</div>
				</div>
			)}
			{tab === "Bildirishnomalar" && (
				<div className='grid gap-5 lg:grid-cols-2'>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'>
						<h2 className='font-bold text-slate-900 dark:text-white'>
							Kanallar
						</h2>
						<p className='mt-1 text-xs text-slate-500'>
							Qaysi kanallarda xabar yuborilsin
						</p>
						{[
							{
								label: "Telegram bot",
								sub: "Mas'ul xodim va rahbarlar",
								value: telegram,
								set: setTelegram,
							},
							{
								label: "SMS",
								sub: "SLA va mijozga qo'ng'iroq eslatmasi",
								value: sms,
								set: setSms,
							},
							{
								label: "Email",
								sub: "Haftalik / oylik hisobot",
								value: email,
								set: setEmail,
							},
						].map((x) => (
							<div
								key={x.label}
								className='flex items-center justify-between border-b border-slate-100 py-4 last:border-0 dark:border-slate-800'
							>
								<div className='flex items-center gap-3'>
									<span className='rounded-lg bg-slate-100 p-2 text-slate-500 dark:bg-slate-800'>
										<Smartphone size={17} />
									</span>
									<div>
										<p className='text-sm font-bold text-slate-800 dark:text-white'>
											{x.label}
										</p>
										<p className='mt-1 text-xs text-slate-400'>{x.sub}</p>
									</div>
								</div>
								<button
									onClick={() => x.set(!x.value)}
									className={`rounded-full px-3 py-1.5 text-xs font-bold ${x.value ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}
								>
									{x.value ? "Yoqilgan" : "O'chirilgan"}
								</button>
							</div>
						))}
					</div>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'>
						<h2 className='font-bold text-slate-900 dark:text-white'>
							Bildirishnoma qoidalari
						</h2>
						<div className='mt-4 space-y-3'>
							{[
								"Yangi lid tayinlanganda",
								"SLA muddati yaqinlashganda",
								"Vazifa kechikkanida",
								"To'lov tasdiqlanganda",
								"Haftalik hisobot tayyor bo'lganda",
							].map((x, i) => (
								<div
									key={x}
									className='flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-950/50'
								>
									<span
										className={`h-2 w-2 rounded-full ${i === 2 ? "bg-red-500" : "bg-blue-500"}`}
									/>
									<span className='flex-1 text-xs font-medium text-slate-600 dark:text-slate-300'>
										{x}
									</span>
									<Check size={15} className='text-emerald-600' />
								</div>
							))}
						</div>
						<button
							onClick={() =>
								notify("Bildirishnoma sozlamalari demo rejimida saqlandi.")
							}
							className='mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white'
						>
							<Settings2 size={16} /> Saqlash
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
