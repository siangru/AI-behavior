// api/submit.js  <-- 完整貼上取代舊檔案
import fetch from 'node-fetch';

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    // 解析 body（Vercel 有時不自動 parse）
    let body = req.body;
    if (!body || typeof body === "string") {
      try { body = JSON.parse(req.body || "{}"); } catch (e) { body = {}; }
    }

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({ status: 'error', message: 'No data received' });
    }

    // ← 把下面網址換成你自己的 GAS Web App URL（含 /exec）
    const GAS_URL = "https://script.google.com/macros/s/AKfycbzUV3qvlA1FY5hJgBPrB7TfvVY6N7vHSquIy1LTloQJxRjwCMm7P0l9wx1fc0IA6Owz/exec";

    // 轉發給 GAS
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const text = await response.text();
    let gasResult;
    try {
      gasResult = JSON.parse(text);
    } catch {
      gasResult = { message: text };
    }

    // 回傳與你現有 plugin 相容的格式（plugin 檢查 result.status === 'success'）
    // 若 GAS 本身就回傳 { status: 'success', ... }，直接包進 data 裡也沒問題
    return res.status(200).json({
      status: 'success',
      data: gasResult
    });

  } catch (err) {
    console.error("Vercel API Error:", err);
    return res.status(500).json({ status: 'error', message: err.message });
  }
}
