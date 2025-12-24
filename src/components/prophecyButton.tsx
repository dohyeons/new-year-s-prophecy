"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ProphecyButton() {
	const router = useRouter();

	return (
		<Button
			className="mb-8 px-12 py-6 bg-[#734A3C] text-lg font-medium text-white cursor-pointer"
			onClick={() => {
				router.push("/questions");
			}}
		>
			2026년 예언 받기
		</Button>
	);
}
