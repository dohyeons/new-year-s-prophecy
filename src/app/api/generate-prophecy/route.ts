import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI();

function parseAIJson(text: string) {
	const cleaned = text
		.replace(/```json/gi, "")
		.replace(/```/g, "")
		.trim();

	return JSON.parse(cleaned);
}

export async function POST(request: Request) {
	try {
		const { thought, emotions } = await request.json();

		const prompt = `
다음 정보를 바탕으로 2026년 예언을 작성하세요.

입력:
- 생각: ${thought}
- 감정: ${emotions}

출력 조건:
- 알라딘, yes24에 실제로 존재하는 책 1권과 문장 1개 선택. 지어내지 말 것.
- 예언은 2~3문장
- 존댓말
- 위안과 안심을 줄 것
- 반드시 JSON만 반환
- 책 제목, 작가, 문장, 예언구를 json형식으로 내보낼 것.

JSON 형식:
{
  "bookTitle": "",
  "bookAuthor": "",
  "quote": "",
  "prophecyText": ""
}
`;

		const response = await client.responses.create({
			model: "gpt-4o-mini",
			input: prompt,
		});

		const rawText = response.output_text;

		const result = parseAIJson(rawText);

		return NextResponse.json({ result });
	} catch (error) {
		console.error("Generate prophecy error:", error);
		return NextResponse.json(
			{ error: "예언 생성 중 서버 오류가 발생했습니다." },
			{ status: 500 }
		);
	}
}
