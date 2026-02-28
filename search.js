const fs = require('fs');
const path = require('path');

// 读取游戏数据
const gamesPath = path.join(__dirname, 'games.json');
const games = JSON.parse(fs.readFileSync(gamesPath, 'utf-8'));

// 获取搜索关键词
const query = process.argv[2] || '';

if (!query) {
  console.log('用法: node search.js <游戏名称>');
  process.exit(1);
}

// 模糊搜索
const results = games.filter(g =>
  g.title.toLowerCase().includes(query.toLowerCase())
).slice(0, 5);

// 输出结果
if (results.length === 0) {
  console.log(`未找到 "${query}" 相关游戏`);
  console.log(`搜索更多：https://www.8090game.com/games?search=${encodeURIComponent(query)}&genre=&sort=latest`);
} else if (results.length === 1) {
  console.log(`🎮 ${results[0].title}`);
  console.log(`直接玩：${results[0].playUrl}`);
} else {
  console.log(`🎮 "${query}" 找到 ${results.length} 个版本：`);
  results.forEach((g, i) => {
    console.log(`${i + 1}. ${g.title}：${g.playUrl}`);
  });
}
