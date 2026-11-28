import type { Config } from "tailwindcss"
const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./features/**/*.{js,ts,jsx,tsx,mdx}",
	],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				ink: "#0b1220",
				navy: "#101c32",
				brand: {
					50: "#eff6ff",
					100: "#dbeafe",
					500: "#3478f6",
					600: "#2563eb",
					700: "#1d4ed8",
				},
			},
			boxShadow: { soft: "0 10px 35px rgba(15, 23, 42, 0.06)" },
		},
	},
	plugins: [],
}
export default config
