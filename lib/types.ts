export type Direction =
	| "Marketing"
	| "Operatorlik"
	| "Buxgalteriya"
	| "Brokerlik"
	| "Litsenziya"
	| "IT xizmati"
	| "Energiya audit"
	| "Maktablar EDUNERO"
	| "SMM"
	| "Xodimlar"
export type TaskStatus = "Yangi" | "Jarayonda" | "Bajarildi" | "Kechikdi"
export type Priority = "Past" | "O'rta" | "Yuqori"
export interface CRMTask {
	id: string
	title: string
	direction: Direction
	assignee: string
	due: string
	status: TaskStatus
	priority: Priority
	description?: string
	checklistRequired?: boolean
	checklistDone?: boolean
	createdAt?: string
}
export interface Employee {
	id: string
	firstName: string
	lastName: string
	age: number
	direction: Direction
	role: string
	phone: string
	status: "Faol" | "Ta'tilda"
}
export interface Lead {
	id: string
	name: string
	phone: string
	source: "Sayt" | "Telegram" | "Telefon"
	status: "Yangi" | "Bog'lanildi" | "Mijoz" | "Yo'qotildi"
	owner: string
	createdAt: string
	budget?: number
}
