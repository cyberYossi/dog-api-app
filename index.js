const axios = require('axios');

const DOG_API_URL = 'https://dog.ceo/api/breed/shiba/images/random';

async function getDogImage() {
  try {
    console.log('🐶 Dog API にアクセスしています...');

    const response = await axios.get(DOG_API_URL, { timeout: 5000 }); // 5秒でタイムアウト
    if (response.data.status === 'success') {
      console.log('✅ 画像取得成功！');
      console.log('画像URL:', response.data.message);
    } else {
      console.error('❌ APIのレスポンス形式が想定と異なります。');
    }
  } catch (error) {
    console.error('⚠️ エラーが発生しました：', error.message);
  }
}

getDogImage();
