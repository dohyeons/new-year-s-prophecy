import { NextResponse } from "next/server";
import OpenAI from "openai";
const client = new OpenAI();

export async function POST(request: Request) {
	try {
		const { thought, emotions } = await request.json();
		const prompt = `당신은 한국 문학에 정통한 예언가입니다. 사용자의 2025년 경험을 바탕으로 2026년을 예언합니다.

사용자 정보:
- 2025년 가장 많이 했던 생각: ${thought}
- 요즘 가장 많이 드는 감정: ${emotions}

요구사항: 사용자의 상황에 알맞은 문장을 실제 한국어 책에서 한 문장을 선택하고, 이를 바탕으로 2026년 예언을 2~3문장으로 존댓말로 작성하세요.

JSON 형식으로만 응답:
{"bookTitle":"책 제목","bookAuthor":"저자명","quote":"발췌 문장","prophecyText":"예언"}`;

		const response = await client.responses.create({
			model: "gpt-5-nano",
			input: prompt,
		});
		const text = response.output_text;
		const result = JSON.parse(text);
		return NextResponse.json({
			result,
		});
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ error: "예언 생성 중 서버 오류가 발생했습니다." },
			{ status: 500 }
		);
	}
}
