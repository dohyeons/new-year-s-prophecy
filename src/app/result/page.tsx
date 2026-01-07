"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface Prophecy {
	bookTitle: string;
	bookAuthor: string;
	quote: string;
	prophecyText: string;
	bookCover?: string;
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
	const [prophecy, setProphecy] = useState<Prophecy | null>(null);
	const [isLoaded, setIsLoaded] = useState(false);
	const [copied, setCopied] = useState(false);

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
		const shareText = `
📖 「${prophecy.bookTitle}」 - ${prophecy.bookAuthor}

✨ ${prophecy.prophecyText}

👉 나도 받아보기: ${baseUrl}`;

		if (navigator.share) {
			try {
				await navigator.share({
					title: "🔮 2026년 나의 책",
					text: shareText,
				});
				return;
			} catch {}
		}

		try {
			await navigator.clipboard.writeText(
				`🔮 2026년 나의 책
				` + shareText
			);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			alert("공유하기가 지원되지 않는 브라우저입니다.");
		}
	};

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="show"
			className="py-8 px-4"
		>
			<motion.div variants={itemVariants} className="mb-4">
				<p className="font-serif font-semibold text-center mb-4 text-[#744A3C]">
					당신을 위한 책
				</p>
				{prophecy.bookCover && (
					<div className="flex justify-center mb-4">
						<Image
							src={prophecy.bookCover}
							alt={prophecy.bookTitle}
							width={128}
							height={180}
							className="rounded-md shadow-lg"
							unoptimized
						/>
					</div>
				)}
				<div className="text-center text-xl font-semibold">{`${prophecy.bookTitle}`}</div>
			</motion.div>
			<motion.div variants={itemVariants}>
				<p className="text-xs text-center text-[#9C8B7D]">
					{prophecy.bookAuthor}
				</p>
			</motion.div>
			<motion.hr variants={itemVariants} className="my-8" />
			<motion.div variants={itemVariants} className="flex flex-col space-y-4">
				<h2 className="text-sm font-bold font-serif text-center text-[#744A3C]">
					2026년, 당신에게
				</h2>
				<p className="text-center text-sm font-semibold text-[#484340]">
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
			<motion.div variants={itemVariants} className="mt-6 text-center">
				<a
					href="mailto:ddhhss0603@gmail.com?subject=2026년 책과 예언 피드백"
					className="inline-flex font-bold items-center underline gap-2 text-sm text-[#9C8B7D] hover:text-[#734A3C] transition-colors"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						className="lucide lucide-mail-icon lucide-mail"
					>
						<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
						<rect x="2" y="4" width="20" height="16" rx="2" />
					</svg>
					개발자에게 의견주기
				</a>
			</motion.div>
		</motion.div>
	);
}
