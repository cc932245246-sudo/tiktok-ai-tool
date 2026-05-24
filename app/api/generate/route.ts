import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { product } = await req.json();

    if (!product) {
      return NextResponse.json(
        { error: "请输入产品名称" },
        { status: 400 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "你是一个专业TikTok爆款短视频文案专家。请生成中文内容，包含标题、开头钩子、卖点、视频脚本、行动号召和标签。",
          },
          {
            role: "user",
            content: `请为这个产品生成TikTok爆款文案：${product}`,
          },
        ],
      }),
    });

    const data = await response.json();

    const text =
      data.choices?.[0]?.message?.content || "生成失败，请检查 API Key。";

    return NextResponse.json({ text });
  } catch (error) {
    return NextResponse.json(
      { error: "服务器错误，请检查配置" },
      { status: 500 }
    );
  }
}