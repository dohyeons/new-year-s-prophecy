"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { BookOpen } from "lucide-react";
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
	{ id: "joyful", label: "즐거움" },
	{ id: "excited", label: "설렘" },
	{ id: "sad", label: "슬픔" },
	{ id: "angry", label: "화남" },
	{ id: "empty", label: "공허함" },
	{ id: "nervous", label: "초조함" },
	{ id: "proud", label: "뿌듯함" },
	{ id: "regretful", label: "후회됨" },
];

export default function QuestionPage() {
	const router = useRouter();
	const [thought, setThought] = useState("");
	const [emotions, setEmotions] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const isValid = thought.length !== 0 && emotions.length !== 0;

	const onSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		const response = await fetch("/api/generate-prophecy", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ thought, emotions }),
		});
		const { result } = await response.json();

		sessionStorage.setItem("prophecy", JSON.stringify(result));
		router.push("/result");
	};

	if (isLoading) {
		return (
			<main className="min-h-screen flex items-center justify-center p-6">
				<div className="text-center space-y-8 page-turn-enter">
					<div className="flex justify-center">
						<div className="relative">
							<BookOpen className="w-20 h-20 animate-pulse" strokeWidth={1.5} />
							<div className="absolute inset-0 animate-ping opacity-20">
								<BookOpen className="w-20 h-20 text-accent" strokeWidth={1.5} />
							</div>
						</div>
					</div>

					<div className="space-y-3">
						<h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">
							책을 펼치는 중...
						</h2>
						<p className="text-muted-foreground text-sm">
							당신을 위한 문장을 찾고 있습니다
						</p>
					</div>

					<div className="flex justify-center gap-2 pt-4">
						<div className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:-0.3s]" />
						<div className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:-0.15s]" />
						<div className="w-2 h-2 rounded-full bg-accent animate-bounce" />
					</div>
				</div>
			</main>
		);
	}

	return (
		<div className="max-w-2xl w-full">
			<form className="gap-12 flex flex-col pt-12" onSubmit={onSubmit}>
				<div className="flex flex-col items-center">
					<h2 className="text-3xl font-semibold">2025년을 돌아보며</h2>
					<p className="text-sm">솔직하게 답변해주세요</p>
				</div>
				<div className="space-y-3 flex flex-col p-4">
					<label htmlFor="thought" className="text-base font-medium">
						2025년 가장 많이 했던 생각은?
					</label>
					<textarea
						id="thought"
						value={thought}
						onChange={e => setThought(e.target.value)}
						placeholder="예: 너무 신나는 한 해였다!"
						className="min-h-12 text-base resize-none bg-card border-border p-2"
						maxLength={40}
					/>
					<p className="text-xs text-muted-foreground text-right">
						{thought.length}/40
					</p>
				</div>
				<div className="flex flex-col space-y-4 p-4">
					<p>요즘 가장 많이 드는 감정은? (복수 선택 가능)</p>
					<div className="grid grid-cols-2 gap-4">
						{emotionOptions.map(emotion => (
							<div key={emotion.id} className="flex items-center space-x-2">
								<Checkbox
									id={emotion.id}
									checked={emotions.includes(emotion.label)}
									onCheckedChange={checked => {
										setEmotions(prev =>
											checked
												? [...prev, emotion.label]
												: prev.filter(el => el !== emotion.label)
										);
									}}
								/>
								<label
									htmlFor={emotion.id}
									className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
								>
									{emotion.label}
								</label>
							</div>
						))}
					</div>
				</div>
				<div className="flex justify-center pt-6">
					<Button
						type="submit"
						disabled={!isValid}
						size="lg"
						className="mb-8 px-12 py-6 bg-[#734A3C] hover:bg-[#734A3C]/90 text-lg font-medium text-white cursor-pointer"
					>
						예언 받기
					</Button>
				</div>
			</form>
		</div>
	);
}
