// api/submit.js
const fetch = require("node-fetch");

module.exports = async function handler(req, res) {
  // 允許跨網域 (CORS)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 處理預檢請求
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  try {
    // 從前端拿到的資料
    const data = req.body || {};

    // Google Apps Script Web App URL
    const GAS_URL = "https://script.google.com/macros/s/AKfycbzUV3qvlA1FY5hJgBPrB7TfvVY6N7vHSquIy1LTloQJxRjwCMm7P0l9wx1fc0IA6Owz/exec";

    // POST 資料給 Google Sheet
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    // 解析回傳結果
    const result = await response.json();

    // 回傳給前端
    res.status(200).json({ success: true, result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
