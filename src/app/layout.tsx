import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "2026년, 책 속 예언",
	description: "책 속 문장과 함께 알아보는 당신의 2026년",
	openGraph: {
		title: "2026년, 책 속 예언",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<main className="bg-[#f8f5ed]">
					<div className="w-full max-w-3xl mx-auto flex flex-col items-center min-h-screen">
						{children}
					</div>
				</main>
			</body>
			<GoogleAnalytics gaId="G-NHE2RL612D" />
		</html>
	);
}
