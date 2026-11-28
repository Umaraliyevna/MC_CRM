"use client"
import { Badge } from "@/components/ui/Badge"
import { PageHeader } from "@/components/ui/PageHeader"
import {
	CalendarDays,
	CheckCircle2,
	Clock3,
	Download,
	Mail,
	Send,
	TrendingUp,
	Users,
} from "lucide-react"
import { useState } from "react"
export default function ReportsPage() {
	const [period, setPeriod] = useState("Haftalik")
	const [notice, setNotice] = useState("")
	const metrics = [
		{
			label: "Bajarilgan vazifalar",
			value: "342",
			change: "+14.2%",
			icon: CheckCircle2,
		},
		{
			label: "Kechikkan vazifalar",
			value: "28",
			change: "-8.4%",
			icon: Clock3,
		},
		{ label: "Yangi lidlar", value: "126", change: "+21.7%", icon: Users },
		{
			label: "Savdo hajmi",
			value: "284 mln",
			change: "+18.5%",
			icon: TrendingUp,
		},
	]
	const send = (channel: string) => {
		setNotice(
			`${period} hisobot ${channel} orqali yuborish uchun navbatga qo'yildi (demo).`,
		)
		setTimeout(() => setNotice(""), 4000)
	}
	return (
		<>
			<PageHeader
				eyebrow='Tahlil va natijalar'
				title='Hisobotlar'
				description="Kunlik, haftalik va oylik ko'rsatkichlar. CRM egasiga Telegram yoki email orqali yuborish sozlamalari."
				action={
					<button
						onClick={() => send("eksport")}
						className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
					>
						<Download size={16} /> Eksport
					</button>
				}
			/>
			{notice && (
				<div className='mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300'>
					{notice}
				</div>
			)}
			<div className='mb-6 flex flex-wrap gap-2'>
				{["Kunlik", "Haftalik", "Oylik"].map((p) => (
					<button
						key={p}
						onClick={() => setPeriod(p)}
						className={`rounded-xl px-4 py-2.5 text-sm font-bold ${period === p ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900"}`}
					>
						<CalendarDays size={15} className='mr-2 inline' />
						{p}
					</button>
				))}
			</div>
			<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
				{metrics.map((m, i) => (
					<div
						key={m.label}
						className='rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900'
					>
						<div className='flex items-center justify-between'>
							<p className='text-xs font-medium text-slate-500'>{m.label}</p>
							<m.icon
								size={18}
								className={i === 1 ? "text-amber-500" : "text-blue-600"}
							/>
						</div>
						<div className='mt-4 flex items-end justify-between'>
							<p className='text-2xl font-bold text-slate-900 dark:text-white'>
								{m.value}
							</p>
							<Badge tone={i === 1 ? "green" : "green"}>{m.change}</Badge>
						</div>
						<p className='mt-2 text-[10px] text-slate-400'>
							{period} hisobot davri
						</p>
					</div>
				))}
			</div>
			<div className='mt-6 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]'>
				<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
					<div className='flex items-center justify-between'>
						<div>
							<h2 className='font-bold text-slate-900 dark:text-white'>
								Xodimlar kesimida
							</h2>
							<p className='mt-1 text-xs text-slate-500'>
								Bajarilgan va kechikkan vazifalar
							</p>
						</div>
						<Badge tone='blue'>{period}</Badge>
					</div>
					<div className='mt-5 overflow-x-auto'>
						<table className='w-full min-w-[500px] text-left'>
							<thead className='text-[10px] uppercase tracking-wider text-slate-400'>
								<tr>
									{[
										"Xodim",
										"Yo'nalish",
										"Bajarildi",
										"Kechikdi",
										"Natija",
									].map((x) => (
										<th
											key={x}
											className='border-b border-slate-100 px-3 py-3 dark:border-slate-800'
										>
											{x}
										</th>
									))}
								</tr>
							</thead>
							<tbody className='text-xs'>
								{[
									["Aziza Karimova", "Marketing", "42", "2", "95%"],
									["Jasur Rasulov", "Operatorlik", "57", "5", "92%"],
									["Madina Aliyeva", "Buxgalteriya", "38", "1", "97%"],
									["Diyor Tursunov", "IT xizmati", "31", "4", "88%"],
								].map((r) => (
									<tr key={r[0]}>
										{r.map((v, i) => (
											<td
												key={i}
												className={`border-b border-slate-50 px-3 py-4 dark:border-slate-800 ${i === 0 ? "font-bold text-slate-800 dark:text-slate-200" : "text-slate-500"}`}
											>
												{v}
											</td>
										))}
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
				<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
					<h2 className='font-bold text-slate-900 dark:text-white'>
						Hisobotni yuborish
					</h2>
					<p className='mt-1 text-xs leading-5 text-slate-500'>
						CRM egasiga avtomatik yoki qo'lda yuborish kanali.
					</p>
					<div className='mt-5 space-y-3'>
						<div className='flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800'>
							<span className='rounded-lg bg-sky-50 p-2 text-sky-600 dark:bg-sky-950'>
								<Send size={18} />
							</span>
							<div className='flex-1'>
								<p className='text-sm font-bold text-slate-800 dark:text-white'>
									Telegram bot
								</p>
								<p className='text-[10px] text-slate-400'>
									Jadval ko'rinishidagi hisobot
								</p>
							</div>
							<button
								onClick={() => send("Telegram")}
								className='rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white'
							>
								Yuborish
							</button>
						</div>
						<div className='flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800'>
							<span className='rounded-lg bg-violet-50 p-2 text-violet-600 dark:bg-violet-950'>
								<Mail size={18} />
							</span>
							<div className='flex-1'>
								<p className='text-sm font-bold text-slate-800 dark:text-white'>
									Email
								</p>
								<p className='text-[10px] text-slate-400'>
									PDF yoki jadval xulosasi
								</p>
							</div>
							<button
								onClick={() => send("Email")}
								className='rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300'
							>
								Yuborish
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}
