"use client";

import { useState } from "react";

export default function Home() {
  const [product, setProduct] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generateCopy() {
    if (!product) return;

    setLoading(true);
    setCopied(false);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });

      const data = await res.json();
      setResult(data.text || "生成失败，请检查 API 配置");
    } catch (error) {
      setResult("生成失败，请检查 API 配置");
    }

    setLoading(false);
  }

  async function copyText() {
    if (!result) return;

    await navigator.clipboard.writeText(result);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "100px",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "10px", fontWeight: "bold" }}>
        TikTok AI文案生成器
      </h1>

      <p style={{ color: "#aaa", marginBottom: "40px" }}>
        输入产品，自动生成爆款TikTok文案
      </p>

      <input
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        placeholder="输入产品..."
        style={{
          width: "500px",
          padding: "18px",
          borderRadius: "12px",
          border: "1px solid #333",
          background: "#111",
          color: "#fff",
          fontSize: "18px",
          outline: "none",
        }}
      />

      <button
        onClick={generateCopy}
        disabled={loading}
        style={{
          marginTop: "30px",
          padding: "14px 32px",
          borderRadius: "10px",
          border: "none",
          background: loading ? "#666" : "#ff4040",
          color: "#fff",
          fontSize: "18px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "生成中..." : "生成文案"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "50px",
            width: "700px",
            background: "#111",
            padding: "30px",
            borderRadius: "16px",
            lineHeight: "1.8",
            whiteSpace: "pre-wrap",
            border: "1px solid #222",
          }}
        >
          <button
            onClick={copyText}
            style={{
              marginBottom: "20px",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: copied ? "#16a34a" : "#2563eb",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {copied ? "已复制 ✅" : "一键复制文案"}
          </button>

          <div>{result}</div>
        </div>
      )}
    </div>
  );
}