import { AppShell } from "@/components/layout/AppShell"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
	title: "MC Consult",
	description:
		"Yo'nalishlar, vazifalar va ish jarayonlarini boshqarish CRM tizimi",
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang='uz' suppressHydrationWarning>
			<body>
				<ThemeProvider>
					<AppShell>{children}</AppShell>
				</ThemeProvider>
			</body>
		</html>
	)
}
