"use client";

import { useState } from "react";

export default function Home() {
  const [product, setProduct] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!product) return;

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product,
        }),
      });

      const data = await res.json();

      setResult(data.result);
    } catch (error) {
      setResult("生成失败");
    }

    setLoading(false);
  }

  function copyText() {
    navigator.clipboard.writeText(result);
    alert("复制成功");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f0f0f",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "60px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "56px",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        TikTok AI文案生成器
      </h1>

      <p
        style={{
          color: "#aaa",
          marginBottom: "40px",
          fontSize: "18px",
        }}
      >
        输入产品，自动生成爆款TikTok文案
      </p >

      <input
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        placeholder="输入产品..."
        style={{
          width: "100%",
          maxWidth: "500px",
          padding: "16px",
          borderRadius: "12px",
          border: "1px solid #333",
          background: "#1a1a1a",
          color: "white",
          fontSize: "18px",
          outline: "none",
        }}
      />

      <button
        onClick={generate}
        disabled={loading}
        style={{
          marginTop: "25px",
          padding: "15px 35px",
          borderRadius: "12px",
          border: "none",
          background: loading ? "#666" : "#ff4d4f",
          color: "white",
          fontSize: "18px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "生成中..." : "生成文案"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "40px",
            width: "100%",
            maxWidth: "800px",
            background: "#1a1a1a",
            padding: "25px",
            borderRadius: "16px",
            lineHeight: "2",
            whiteSpace: "pre-wrap",
          }}
        >
          {result}

          <button
            onClick={copyText}
            style={{
              marginTop: "25px",
              background: "#22c55e",
              color: "white",
              padding: "12px 24px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            一键复制
          </button>
        </div>
      )}
    </main>
  );
}