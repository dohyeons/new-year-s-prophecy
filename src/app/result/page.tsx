"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface Prophecy {
	bookTitle: string;
	bookAuthor: string;
	quote: string;
	prophecyText: string;
}

const containerVariants = {
	hidden: {},
	show: {
		transition: {
			staggerChildren: 0.2,
			delayChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ResultPage() {
	const router = useRouter();
	const [copied, setCopied] = useState(false);
	const [prophecy, setProphecy] = useState<Prophecy | null>(null);
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		const stored = sessionStorage.getItem("prophecy");
		if (stored) {
			const data = JSON.parse(stored) as Prophecy;
			// eslint-disable-next-line
			setProphecy(data);
		}
		setIsLoaded(true);
	}, []);

	if (!isLoaded) {
		return <div className="py-8 px-4 text-center">로딩 중...</div>;
	}

	if (!prophecy) {
		return (
			<div className="py-8 px-4 text-center">
				<p className="mb-4">예언 결과가 없습니다.</p>
				<Button
					onClick={() => router.push("/")}
					className="px-12 py-6 bg-[#734A3C] hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
				>
					예언 받으러 가기
				</Button>
			</div>
		);
	}

	const handleShare = async () => {
		const baseUrl = window.location.origin;
		const shareText = `🔮 2026년 나의 예언

📖 「${prophecy.bookTitle}」 - ${prophecy.bookAuthor}

✨ ${prophecy.prophecyText}

👉 나도 예언 받기: ${baseUrl}`;

		await navigator.clipboard.writeText(shareText);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="show"
			className="py-8 px-4"
		>
			<motion.div variants={itemVariants} className="mb-4">
				<p className="text-xs text-center mb-2">당신을 위한 책</p>
				<div className="text-center text-3xl font-semibold">{`"${prophecy.bookTitle}"`}</div>
			</motion.div>
			<motion.div variants={itemVariants}>
				<p className="text-xs text-center text-gray-400">
					{prophecy.bookAuthor}
				</p>
			</motion.div>
			<motion.hr variants={itemVariants} className="my-8" />
			<motion.div variants={itemVariants} className="flex flex-col space-y-4">
				<h2 className="text-center text-2xl font-semibold">2026년, 당신에게</h2>
				<p className="text-xl text-center font-serif font-semibold">
					{prophecy.prophecyText}
				</p>
			</motion.div>
			<motion.div
				variants={itemVariants}
				className="flex md:flex-row flex-col space-x-2 mt-8"
			>
				<Button
					onClick={handleShare}
					className="mb-4 md:flex-1/2 px-12 w-full py-6 bg-[#734A3C] hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
				>
					{copied ? "복사됨!" : "공유하기"}
				</Button>
				<Button
					onClick={() => router.push("/")}
					className="px-12 md:flex-1/2 w-full py-6 bg-[#734A3C] hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
				>
					다시하기
				</Button>
			</motion.div>
		</motion.div>
	);
}
