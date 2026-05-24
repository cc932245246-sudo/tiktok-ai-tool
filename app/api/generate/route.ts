export async function POST(req: Request) {
  try {
    const body = await req.json();
    const product = body.product || body.text || "";

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `请帮我生成3条TikTok爆款营销文案，产品是：${product}`,
          },
        ],
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.log("OpenAI错误：", data);
      return Response.json(
        { error: data.error?.message || "OpenAI API 调用失败" },
        { status: 500 }
      );
    }

    const text = data.choices?.[0]?.message?.content || "没有生成内容";

    return Response.json({ result: text });
  } catch (error) {
    console.log("服务器错误：", error);
    return Response.json({ error: "服务器错误" }, { status: 500 });
  }
}