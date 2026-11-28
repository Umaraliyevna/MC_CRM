"use client"
import { PageHeader } from "@/components/ui/PageHeader"
import { TaskTable } from "@/features/tasks/TaskTable"
import { demoTasks } from "@/lib/demo-data"
export default function TasksPage() {
	return (
		<>
			<PageHeader
				eyebrow='Ishlarni boshqarish'
				title='Vazifalar'
				description="Kunlik va haftalik vazifalarni yarating, mas'ul xodim belgilang va bajarilish holatini kuzating."
			/>
			<div className='mb-5 grid gap-3 sm:grid-cols-3'>
				{[
					{
						label: "Yangi",
						value: demoTasks.filter((t) => t.status === "Yangi").length,
						color: "text-blue-600",
					},
					{
						label: "Jarayonda",
						value: demoTasks.filter((t) => t.status === "Jarayonda").length,
						color: "text-amber-600",
					},
					{
						label: "Kechikkan",
						value: demoTasks.filter((t) => t.status === "Kechikdi").length,
						color: "text-red-600",
					},
				].map((x) => (
					<div
						key={x.label}
						className='rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
					>
						<p className='text-xs text-slate-500'>{x.label}</p>
						<p className={`mt-2 text-2xl font-bold ${x.color}`}>{x.value}</p>
					</div>
				))}
			</div>
			<TaskTable initialTasks={demoTasks} />
		</>
	)
}
