"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const emotionOptions = [
	{ id: "anxious", label: "불안함" },
	{ id: "tired", label: "지침" },
	{ id: "lonely", label: "외로움" },
	{ id: "hopeful", label: "기대됨" },
	{ id: "confused", label: "혼란스러움" },
	{ id: "grateful", label: "감사함" },
	{ id: "frustrated", label: "답답함" },
	{ id: "peaceful", label: "평온함" },
];

export default function QuestionPage() {
	const router = useRouter();
	const [thought, setThought] = useState("");
	const [emotions, setEmotions] = useState<string[]>([]);

	const onSubmit = async (e: FormEvent) => {
		e.preventDefault();
		const response = await fetch("/api/generate-prophecy", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ thought, emotions }),
		});
		const { result } = await response.json();
		console.log(result);
		const params = new URLSearchParams({
			bookTitle: result.bookTitle,
			bookAuthor: result.bookAuthor,
			quote: result.quote,
			prophecyText: result.prophecyText,
		});
		router.push(`/result?${params.toString()}`);
	};
	return (
		<div className="max-w-2xl w-full">
			<form className="gap-12 flex flex-col pt-12" onSubmit={onSubmit}>
				<div className="flex flex-col items-center">
					<h2 className="text-3xl font-semibold">2025년을 돌아보며</h2>
					<p className="text-sm">솔직하게 답변해주세요</p>
				</div>
				<div className="space-y-3 flex flex-col">
					<label htmlFor="thought" className="text-base font-medium">
						2025년 가장 많이 했던 생각은?
					</label>
					<textarea
						id="thought"
						value={thought}
						onChange={e => setThought(e.target.value)}
						placeholder="예: 이대로 괜찮은 걸까"
						className="min-h-12 text-base resize-none bg-card border-border p-2"
						maxLength={40}
					/>
					<p className="text-xs text-muted-foreground text-right">
						{thought.length}/40
					</p>
				</div>
				<div className="flex flex-col space-y-4">
					<p>요즘 가장 많이 드는 감정은? (복수 선택 가능)</p>
					<div className="grid grid-cols-2 gap-4">
						{emotionOptions.map(emotion => (
							<div key={emotion.id}>
								<input
									type="checkbox"
									value={emotion.label}
									id={emotion.id}
									className="mr-2"
									onChange={e => {
										setEmotions(prev =>
											prev.includes(e.target.value)
												? prev.filter(el => el !== e.target.value)
												: [...prev, e.target.value]
										);
									}}
								/>
								<label htmlFor={emotion.id}>{emotion.label}</label>
							</div>
						))}
					</div>
				</div>
				<div className="flex justify-center pt-6">
					<Button
						type="submit"
						size="lg"
						className="mb-8 px-12 py-6 bg-[#734A3C] text-lg font-medium text-white cursor-pointer"
					>
						예언 받기
					</Button>
				</div>
			</form>
		</div>
	);
}
