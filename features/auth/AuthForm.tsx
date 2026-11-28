"use client"
import { DIRECTIONS } from "@/lib/constants"
import {
	ArrowLeft,
	ArrowRight,
	Building2,
	CheckCircle2,
	Eye,
	EyeOff,
	LockKeyhole,
	Phone,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"
export function AuthForm({ mode }: { mode: "login" | "register" }) {
	const isRegister = mode === "register"
	const [showPass, setShowPass] = useState(false)
	const [done, setDone] = useState(false)
	const [firstName, setFirstName] = useState("")
	const [lastName, setLastName] = useState("")
	const [direction, setDirection] = useState(DIRECTIONS[0])
	const [phone, setPhone] = useState("")
	const [password, setPassword] = useState("")
	const submit = (e: React.FormEvent) => {
		e.preventDefault()
		setDone(true)
	}
	return (
		<div className='grid min-h-screen lg:grid-cols-2'>
			<div className='relative hidden overflow-hidden bg-[#0b1730] p-12 text-white lg:flex lg:flex-col lg:justify-between'>
				<div className='absolute -right-32 -top-20 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl' />
				<div className='absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl' />
				<Link href='/' className='relative z-10 flex items-center gap-3'>
					<span className='flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600'>
						<Building2 size={23} />
					</span>
					<span className='text-xl font-extrabold'>MC Consult</span>
				</Link>
				<div className='relative z-10 max-w-lg'>
					<span className='rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-200'>
						MC Consult WORKSPACE
					</span>
					<h1 className='mt-6 text-5xl font-extrabold leading-[1.1] tracking-tight'>
						Jamoangizni bir joyda{" "}
						<span className='text-blue-400'>boshqaring.</span>
					</h1>
					<p className='mt-5 max-w-md text-sm leading-7 text-slate-300'>
						Vazifalar, xodimlar, mijozlar va avtomatlashtirilgan jarayonlar —
						barchasi yagona boshqaruv panelida.
					</p>
					<div className='mt-9 space-y-4'>
						{[
							"10 ta ish yo'nalishi",
							"SLA va avtomatik eslatmalar",
							"Haftalik va oylik hisobotlar",
						].map((x) => (
							<div
								key={x}
								className='flex items-center gap-3 text-sm text-slate-200'
							>
								<CheckCircle2 size={18} className='text-emerald-400' />
								{x}
							</div>
						))}
					</div>
				</div>
				<p className='relative z-10 text-xs text-slate-500'>
					© 2026 Nexus CRM. Ichki foydalanish uchun.
				</p>
			</div>
			<div className='flex items-center justify-center px-5 py-10 sm:px-10'>
				<div className='w-full max-w-md'>
					<Link
						href='/'
						className='mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-blue-600'
					>
						<ArrowLeft size={15} /> Bosh sahifaga qaytish
					</Link>
					<div className='mb-8 lg:hidden'>
						<span className='inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white'>
							<Building2 size={22} />
						</span>
					</div>
					<p className='text-xs font-bold uppercase tracking-[.18em] text-blue-600'>
						{isRegister ? "Yangi hisob" : "Xush kelibsiz"}
					</p>
					<h2 className='mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white'>
						{isRegister ? "Hisob yarating" : "Hisobingizga kiring"}
					</h2>
					<p className='mt-2 text-sm leading-6 text-slate-500'>
						{isRegister
							? "Jamoangiz bilan ishlashni boshlash uchun ma'lumotlarni kiriting."
							: "CRM boshqaruv paneliga kirish uchun telefon va parolingizni kiriting."}
					</p>
					{done ? (
						<div className='mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800'>
							<CheckCircle2 size={24} className='mb-2' />
							<p className='font-bold'>Demo so'rov qabul qilindi</p>
							<p className='mt-1 leading-6'>
								Bu frontend namuna. Haqiqiy kirish/ro'yxatdan o'tish uchun
								backend API ulanishi kerak.
							</p>
							<Link
								href='/'
								className='mt-4 inline-flex items-center gap-2 font-bold text-emerald-800'
							>
								Dashboardga o'tish <ArrowRight size={15} />
							</Link>
						</div>
					) : (
						<form onSubmit={submit} className='mt-7 space-y-4'>
							{isRegister && (
								<div className='grid grid-cols-2 gap-3'>
									<label className='text-xs font-semibold text-slate-600'>
										Ism
										<input
											required
											value={firstName}
											onChange={(e) => setFirstName(e.target.value)}
											placeholder='Ismingiz'
											className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
										/>
									</label>
									<label className='text-xs font-semibold text-slate-600'>
										Familiya
										<input
											required
											value={lastName}
											onChange={(e) => setLastName(e.target.value)}
											placeholder='Familiyangiz'
											className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
										/>
									</label>
								</div>
							)}
							{isRegister && (
								<label className='block text-xs font-semibold text-slate-600'>
									Ish yo'nalishi
									<select
										value={direction}
										onChange={(e) =>
											setDirection(e.target.value as typeof direction)
										}
										className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
									>
										{DIRECTIONS.map((d) => (
											<option key={d}>{d}</option>
										))}
									</select>
								</label>
							)}
							<label className='block text-xs font-semibold text-slate-600'>
								Telefon raqam
								<span className='relative mt-2 block'>
									<Phone
										size={16}
										className='absolute left-3 top-3.5 text-slate-400'
									/>
									<input
										required
										value={phone}
										onChange={(e) => setPhone(e.target.value)}
										placeholder='+998 90 123 45 67'
										className='w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm font-normal outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
									/>
								</span>
							</label>
							<label className='block text-xs font-semibold text-slate-600'>
								Parol
								<span className='relative mt-2 block'>
									<LockKeyhole
										size={16}
										className='absolute left-3 top-3.5 text-slate-400'
									/>
									<input
										required
										minLength={6}
										type={showPass ? "text" : "password"}
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										placeholder='Kamida 6 ta belgi'
										className='w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-11 text-sm font-normal outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
									/>
									<button
										type='button'
										onClick={() => setShowPass((v) => !v)}
										className='absolute right-3 top-3 text-slate-400'
									>
										{showPass ? <EyeOff size={16} /> : <Eye size={16} />}
									</button>
								</span>
							</label>
							{!isRegister && (
								<div className='text-right'>
									<button
										type='button'
										className='text-xs font-semibold text-blue-600'
									>
										Parolni unutdingizmi?
									</button>
								</div>
							)}
							<button
								type='submit'
								className='flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700'
							>
								{isRegister ? "Ro'yxatdan o'tish" : "Kirish"}{" "}
								<ArrowRight size={16} />
							</button>
							<div className='relative py-1'>
								<div className='absolute inset-0 flex items-center'>
									<span className='w-full border-t border-slate-200 dark:border-slate-800' />
								</div>
								<div className='relative flex justify-center'>
									<span className='bg-slate-50 px-3 text-xs text-slate-400 dark:bg-slate-950'>
										yoki
									</span>
								</div>
							</div>
							<button
								type='button'
								onClick={() => setDone(true)}
								className='flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
							>
								<svg
									width='17'
									height='17'
									viewBox='0 0 48 48'
									aria-hidden='true'
								>
									<path
										fill='#EA4335'
										d='M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'
									/>
									<path
										fill='#4285F4'
										d='M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.99 46.98 31.88 46.98 24.55z'
									/>
									<path
										fill='#FBBC05'
										d='M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.54 2.56 10.78l7.97-6.19z'
									/>
									<path
										fill='#34A853'
										d='M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'
									/>
								</svg>
								Google orqali davom etish
							</button>
						</form>
					)}
					<p className='mt-7 text-center text-sm text-slate-500'>
						{isRegister ? "Hisobingiz bormi?" : "Hali hisobingiz yo'qmi?"}{" "}
						<Link
							href={isRegister ? "/login" : "/register"}
							className='font-bold text-blue-600 hover:text-blue-700'
						>
							{isRegister ? "Kirish" : "Ro'yxatdan o'tish"}
						</Link>
					</p>
					<p className='mt-5 text-center text-[10px] leading-5 text-slate-400'>
						Davom etish orqali tashkilotingizning ichki foydalanish qoidalariga
						rozilik bildirasiz.
					</p>
				</div>
			</div>
		</div>
	)
}
