import clsx from "clsx"
export function Badge({
	children,
	tone = "gray",
}: {
	children: React.ReactNode
	tone?: "gray" | "blue" | "green" | "red" | "amber" | "violet"
}) {
	const styles = {
		gray: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
		blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300",
		green:
			"bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300",
		red: "bg-red-50 text-red-700 dark:bg-red-950/70 dark:text-red-300",
		amber:
			"bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300",
		violet:
			"bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300",
	}
	return (
		<span
			className={clsx(
				"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
				styles[tone],
			)}
		>
			{children}
		</span>
	)
}
