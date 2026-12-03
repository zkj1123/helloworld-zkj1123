const express = require('express');
const app = express();

// 页面上显示的名字
const YOUR_NAME = '朱柯嘉';

app.get('/', (req, res) => {
  const now = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
  res.send(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的第一个网站</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      padding: 20px;
    }
    h1 { font-size: 2rem; margin-bottom: 16px; text-align: center; }
    p  { font-size: 1.1rem; opacity: 0.9; }
    .time { margin-top: 24px; font-size: 1rem; background: rgba(255,255,255,0.15); padding: 10px 18px; border-radius: 10px; }
  </style>
</head>
<body>
  <h1>Hello World！我是${YOUR_NAME}，我的第一个AI开发的网站</h1>
  <p>这是我用 Node.js + AI 助理做出来的网站</p>
  <div class="time">当前服务器时间：${now}</div>
</body>
</html>`);
});

// 导出 Express 应用给 Vercel（Serverless 函数直接调用）
module.exports = app;

// 仅本地调试时监听端口；Vercel 线上由平台接管
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`网站已启动：http://localhost:${port}`);
  });
}
