"use client";

import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
	const router = useRouter();

	return (
		<div className="flex flex-col items-center py-12 px-8">
			<div className="rounded-full bg-[#ebe2da] p-4 mb-6">
				<BookOpen size={64} color="#734A3C" />
			</div>
			<div className="mb-8">
				<h1 className="font-sans text-5xl font-bold mb-4 text-center">
					2026년, 책 속 예언
				</h1>
				<p className="text-xl font-light text-center">
					책 속 문장과 함께 알아보는 당신의 2026년
				</p>
			</div>
			<div className="text-sm text-muted-foreground pt-8 mb-8">
				<p className="text-center mb-3">두 가지 질문에 답하면</p>
				<p className="">당신을 위한 책 구절과 함께 2026년을 예언해드립니다</p>
			</div>
			<div></div>
			<Button
				className="mb-8 px-12 py-6 bg-[#734A3C]  hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
				onClick={() => {
					router.push("/questions");
				}}
			>
				2026년 예언 받기
			</Button>

			<p className="text-[#6c6158] text-xs pt-8">
				로그인 없이 가볍게 사용 가능합니다
			</p>
		</div>
	);
}
