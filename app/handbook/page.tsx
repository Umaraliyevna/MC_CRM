import { PageHeader } from "@/components/ui/PageHeader"
import { BookOpenCheck, FileText, ShieldCheck, TimerReset } from "lucide-react"
const guides = [
	{
		title: "Mijoz bilan ishlash standarti",
		category: "Savdo va operatorlik",
		time: "5 daqiqa",
		icon: BookOpenCheck,
		text: "Mijoz murojaatini qabul qilish, ehtiyojini aniqlash va keyingi qadamni CRMga qayd etish.",
	},
	{
		title: "Vazifalarni to'g'ri yopish",
		category: "Ichki tartib",
		time: "3 daqiqa",
		icon: ShieldCheck,
		text: "Vazifani yakunlashdan oldin izoh, kerakli fayl va checklist bandlari to'liq bajarilganini tekshiring.",
	},
	{
		title: "SLA va kechikishlar",
		category: "Workflow",
		time: "4 daqiqa",
		icon: TimerReset,
		text: "Muddat yaqinlashganda eslatma yuboriladi. SLA buzilganda rahbarga xabar berish va qayta tayinlash jarayoni ishlaydi.",
	},
	{
		title: "Hisobot topshirish",
		category: "Hisobotlar",
		time: "4 daqiqa",
		icon: FileText,
		text: "Haftalik va oylik natijalarni belgilangan muddatda tekshiring va CRM egasiga yuborish uchun tayyorlang.",
	},
]
export default function HandbookPage() {
	return (
		<>
			<PageHeader
				eyebrow='Xodimlar markazi'
				title="Ichki qo'llanma"
				description="Jamoa uchun ish tartibi, jarayonlar va asosiy ko'rsatmalar."
			/>
			<div className='grid gap-4 md:grid-cols-2'>
				{guides.map((g, i) => (
					<article
						key={g.title}
						className='rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900'
					>
						<div className='flex items-start justify-between'>
							<span className='rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300'>
								<g.icon size={21} />
							</span>
							<span className='text-xs text-slate-400'>{g.time} o'qish</span>
						</div>
						<p className='mt-5 text-[10px] font-bold uppercase tracking-widest text-blue-600'>
							{g.category}
						</p>
						<h2 className='mt-2 text-lg font-bold text-slate-900 dark:text-white'>
							{g.title}
						</h2>
						<p className='mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400'>
							{g.text}
						</p>
						<div className='mt-5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500 dark:border-slate-800'>
							Bo'lim {String(i + 1).padStart(2, "0")}{" "}
							<span className='float-right text-blue-600'>
								Ko'rsatmani o'qish ↗
							</span>
						</div>
					</article>
				))}
			</div>
		</>
	)
}
