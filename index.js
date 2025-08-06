// index.js
const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const port = 30004;

// publicフォルダの静的ファイルを提供
app.use(express.static(path.join(__dirname, 'public')));

// /dogエンドポイントにアクセスしたときに画像URLを返す
app.get('/dog', async (req, res) => {
  try {
    const response = await axios.get('https://dog.ceo/api/breeds/image/random');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: '犬の画像を取得できませんでした' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
