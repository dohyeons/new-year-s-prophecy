import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI();

interface AladinBook {
	title: string;
	author: string;
	description: string;
	publisher: string;
	pubDate: string;
	categoryName: string;
	cover: string;
}

interface AladinResponse {
	item: Array<{
		title: string;
		author: string;
		description: string;
		publisher: string;
		pubDate: string;
		categoryName: string;
		cover: string;
	}>;
}

function getSearchKeywords(emotions: string[]): string[] {
	const emotionKeywords: Record<string, string[]> = {
		불안함: ["위로", "마음", "치유"],
		지침: ["휴식", "쉼", "회복"],
		외로움: ["관계", "사랑", "연결"],
		기대됨: ["희망", "꿈", "미래"],
		혼란스러움: ["방향", "선택", "결정"],
		감사함: ["행복", "감사", "일상"],
		답답함: ["변화", "성장", "돌파"],
		평온함: ["명상", "평화", "고요"],
		즐거움: ["행복", "기쁨", "웃음"],
		설렘: ["시작", "새로움", "도전"],
		슬픔: ["위로", "치유", "눈물"],
		화남: ["감정", "분노", "해소"],
		공허함: ["의미", "존재", "채움"],
		초조함: ["안정", "평온", "여유"],
		뿌듯함: ["성취", "보람", "성공"],
		후회됨: ["용서", "과거", "치유"],
	};

	const keywords: string[] = [];
	for (const emotion of emotions) {
		if (emotionKeywords[emotion]) {
			keywords.push(...emotionKeywords[emotion]);
		}
	}

	return [...new Set(keywords)].slice(0, 3);
}

async function searchAladinBooks(keyword: string): Promise<AladinBook[]> {
	const ttbKey = process.env.ALADIN_TTB_KEY;

	const url = `https://www.aladin.co.kr/ttb/api/ItemSearch.aspx?ttbkey=${ttbKey}&Query=${encodeURIComponent(
		keyword
	)}&QueryType=Keyword&MaxResults=5&start=1&SearchTarget=Book&output=js&Version=20131101&Cover=Big`;

	try {
		const response = await fetch(url);
		const data = (await response.json()) as AladinResponse;

		if (!data.item || data.item.length === 0) {
			return [];
		}

		return data.item.map(book => ({
			title: book.title,
			author: book.author,
			description: book.description,
			publisher: book.publisher,
			pubDate: book.pubDate,
			categoryName: book.categoryName,
			cover: book.cover,
		}));
	} catch (error) {
		console.error("알라딘 API 오류:", error);
		return [];
	}
}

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

		const keywords = getSearchKeywords(emotions);
		const allBooks: AladinBook[] = [];

		for (const keyword of keywords) {
			const books = await searchAladinBooks(keyword);
			allBooks.push(...books);
		}

		const uniqueBooks = allBooks.filter(
			(book, index, self) =>
				index === self.findIndex(b => b.title === book.title)
		);

		const bookList =
			uniqueBooks.length > 0
				? uniqueBooks
						.slice(0, 10)
						.map(
							(b, i) =>
								`${i + 1}. 「${b.title}」 - ${b.author}\n   설명: ${
									b.description || "없음"
								}`
						)
						.join("\n")
				: "검색된 책이 없습니다. 유명한 한국 문학이나 베스트셀러에서 선택해주세요.";

		const prompt = `
다음 정보를 바탕으로 2026년 예언을 작성하세요.

사용자 정보:
- 생각: ${thought}
- 감정: ${emotions.join(", ")}

아래 책 목록에서 사용자의 상황에 가장 알맞은 책 1권을 선택하세요:
${bookList}

출력 조건:
- 위 목록에서 책을 선택하고, 해당 책의 내용과 어울리는 의미 있는 문장을 작성하세요
- 문장은 책의 주제와 분위기에 맞게 작성하세요
- 예언은 2~3문장, 존댓말
- 위안과 안심을 줄 것
- 반드시 JSON만 반환

JSON 형식:
{
  "bookTitle": "선택한 책 제목",
  "bookAuthor": "저자명",
  "quote": "책의 주제에 맞는 의미 있는 문장",
  "prophecyText": "2026년 예언"
}
`;

		const response = await client.responses.create({
			model: "gpt-4o-mini",
			input: prompt,
		});

		const rawText = response.output_text;
		const result = parseAIJson(rawText);

		const selectedBook = uniqueBooks.find(
			book =>
				book.title.includes(result.bookTitle) ||
				result.bookTitle.includes(book.title.split(" - ")[0])
		);

		if (selectedBook?.cover) {
			result.bookCover = selectedBook.cover;
		}

		return NextResponse.json({ result });
	} catch (error) {
		console.error("Generate prophecy error:", error);
		return NextResponse.json(
			{ error: "예언 생성 중 서버 오류가 발생했습니다." },
			{ status: 500 }
		);
	}
}
