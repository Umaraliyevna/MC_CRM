import {
	FileText,
	Handshake,
	Headset,
	LucideIcon,
	Monitor,
	Receipt,
	School,
	Smartphone,
	TrendingUp,
	Users,
	Zap,
} from "lucide-react"
import type { Direction } from "./types"
export const DIRECTIONS: Direction[] = [
	"Marketing",
	"Operatorlik",
	"Buxgalteriya",
	"Brokerlik",
	"Litsenziya",
	"IT xizmati",
	"Energiya audit",
	"Maktablar EDUNERO",
	"SMM",
	"Xodimlar",
]

export const DIRECTION_META: Record<
	Direction,
	{ icon: LucideIcon; color: string; description: string }
> = {
	Marketing: {
		icon: TrendingUp,
		color: "blue",
		description: "Lidlar, kampaniyalar va konversiya",
	},
	Operatorlik: {
		icon: Headset,
		color: "violet",
		description: "Kiruvchi va chiquvchi qo'ng'iroqlar",
	},
	Buxgalteriya: {
		icon: Receipt,
		color: "emerald",
		description: "To'lovlar, hisob-faktura va hisobot",
	},
	Brokerlik: {
		icon: Handshake,
		color: "amber",
		description: "Mijozlar va brokerlik bitimlari",
	},
	Litsenziya: {
		icon: FileText,
		color: "cyan",
		description: "Arizalar va litsenziya hujjatlari",
	},
	"IT xizmati": {
		icon: Monitor,
		color: "indigo",
		description: "Texnik topshiriqlar va yordam",
	},
	"Energiya audit": {
		icon: Zap,
		color: "orange",
		description: "Audit jarayonlari va tekshiruvlar",
	},
	"Maktablar EDUNERO": {
		icon: School,
		color: "pink",
		description: "Maktablar bilan ishlash va EDUNERO",
	},
	SMM: {
		icon: Smartphone,
		color: "rose",
		description: "Kontent, postlar va ijtimoiy tarmoqlar",
	},
	Xodimlar: {
		icon: Users,
		color: "slate",
		description: "Xodimlar bazasi va ichki qo'llanma",
	},
}
