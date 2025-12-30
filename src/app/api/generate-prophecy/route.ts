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

요구사항:
1. 사용자 정보에 제공된 사용자가 2025년 가장 많이 했던 생각과 요즘 많이 드는 감정을 바탕으로 사용자의 상황에 알맞은 알라딘이나 yes24에서 구매 가능한 실제 한국어 책(한국 문학, 번역서 모두 가능)에서 한 문장을 선택하세요
2. 그 문장을 바탕으로 2026년에 대한 예언을 작성하세요
3. 단정적이지 말고, 조용한 확신의 느낌으로 작성하세요
4. 한국어 감성을 살린 문장으로 존댓말로 작성하세요

응답 형식 (JSON):
{
  "bookTitle": "책 제목",
  "bookAuthor": "저자명",
  "quote": "책에서 발췌한 실제 문장",
  "prophecyText": "2026년 예언 (2-3문장)"
}

반드시 JSON 형식으로만 응답하세요.`;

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
