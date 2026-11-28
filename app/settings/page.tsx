"use client"
import { PageHeader } from "@/components/ui/PageHeader"
import { Bell, Building2, LockKeyhole, Save, UserRound } from "lucide-react"
import { useState } from "react"
export default function SettingsPage() {
	const [saved, setSaved] = useState(false)
	return (
		<>
			<PageHeader
				eyebrow='Tizim boshqaruvi'
				title='Sozlamalar'
				description='CRM tashkiloti, profil, bildirishnoma va xavfsizlik parametrlarini boshqarish.'
			/>
			<div className='grid gap-5 xl:grid-cols-[220px_1fr]'>
				<aside className='h-fit rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900'>
					{[
						{ label: "Tashkilot", icon: Building2 },
						{ label: "Profil", icon: UserRound },
						{ label: "Bildirishnomalar", icon: Bell },
						{ label: "Xavfsizlik", icon: LockKeyhole },
					].map((x, i) => (
						<button
							key={x.label}
							className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${i === 0 ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
						>
							<x.icon size={17} />
							{x.label}
						</button>
					))}
				</aside>
				<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7'>
					<h2 className='text-lg font-bold text-slate-900 dark:text-white'>
						Tashkilot ma'lumotlari
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						CRM nomi va asosiy sozlamalar.
					</p>
					<div className='mt-6 grid gap-5 sm:grid-cols-2'>
						<label className='text-xs font-semibold text-slate-500'>
							Tashkilot nomi
							<input
								defaultValue='MC CRM'
								className='mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
							/>
						</label>
						<label className='text-xs font-semibold text-slate-500'>
							Vaqt mintaqasi
							<select
								defaultValue='Asia/Tashkent'
								className='mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white'
							>
								<option value='Asia/Tashkent'>Asia/Tashkent (UTC+5)</option>
								<option>UTC</option>
							</select>
						</label>
						<label className='text-xs font-semibold text-slate-500'>
							CRM egasi Telegram ID
							<input
								placeholder='Masalan: 123456789'
								className='mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white'
							/>
						</label>
						<label className='text-xs font-semibold text-slate-500'>
							Hisobot emaili
							<input
								placeholder='owner@company.uz'
								type='email'
								className='mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white'
							/>
						</label>
					</div>

					<button
						onClick={() => {
							setSaved(true)
							setTimeout(() => setSaved(false), 3000)
						}}
						className='mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white'
					>
						<Save size={16} />
						{saved ? "Demo saqlandi" : "Saqlash"}
					</button>
				</div>
			</div>
		</>
	)
}
