// api/submit.js
import fetch from 'node-fetch';

export default async function handler(req, res) {
  // ✅ 基本 CORS 設定
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // ✅ 處理預檢請求（OPTIONS）
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    // ✅ 確保 body 存在（Vercel 有時不自動解析）
    let body = req.body;
    if (!body || typeof body === "string") {
      try {
        body = JSON.parse(req.body || "{}");
      } catch (e) {
        body = {};
      }
    }

    // ✅ 若沒收到任何資料
    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({ success: false, error: "No data received" });
    }

    // ✅ 你的 Google Apps Script URL
    const GAS_URL = "https://script.google.com/macros/s/AKfycbzUV3qvlA1FY5hJgBPrB7TfvVY6N7vHSquIy1LTloQJxRjwCMm7P0l9wx1fc0IA6Owz/exec";

    // ✅ 將資料轉發到 GAS
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    let resultText = await response.text();
    let result;
    try {
      result = JSON.parse(resultText);
    } catch {
      result = { message: resultText };
    }

    // ✅ 成功回傳
    return res.status(200).json({ success: true, result });
  } catch (err) {
    console.error("❌ API Error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
