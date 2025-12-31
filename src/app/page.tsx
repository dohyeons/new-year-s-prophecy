"use client";

import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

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

export default function Home() {
	const router = useRouter();

	return (
		<motion.div
			className="flex flex-col items-center py-12 px-8"
			variants={containerVariants}
			initial="hidden"
			animate="show"
		>
			{/* 각 모션 요소는 itemVariants를 공유함 */}
			<motion.div
				variants={itemVariants}
				className="rounded-full bg-[#ebe2da] p-4 mb-6"
			>
				<BookOpen size={64} color="#734A3C" />
			</motion.div>

			<motion.div variants={itemVariants} className="mb-8">
				<h1 className="font-sans text-5xl font-bold mb-4 text-center break-keep">
					2026년, 책과 예언
				</h1>
				<p className="text-xl font-light text-center break-keep">
					책과 함께 알아보는 당신의 2026년
				</p>
			</motion.div>

			<motion.div
				variants={itemVariants}
				className="text-sm pt-8 mb-8 break-keep"
			>
				<p className="text-center mb-3">두 가지 질문에 답하면</p>
				<p className="text-center">
					당신을 위한 책과 함께 2026년을 예언해드립니다
				</p>
			</motion.div>

			<motion.div variants={itemVariants}>
				<Button
					className="mb-8 px-12 py-6 bg-[#734A3C] hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
					onClick={() => {
						router.push("/questions");
					}}
				>
					2026년 예언 받기
				</Button>
			</motion.div>

			<motion.div
				variants={itemVariants}
				className="text-[#6c6158] text-xs pt-8"
			>
				로그인 없이 가볍게 사용 가능합니다
			</motion.div>
		</motion.div>
	);
}
