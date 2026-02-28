---
name: fc-game-search
description: 当用户想要搜索、查找、玩红白机游戏、FC游戏、NES游戏、怀旧游戏、经典游戏时使用此技能。触发词包括"红白机游戏"、"FC游戏"、"NES游戏"、"魂斗罗"、"超级玛丽"、"坦克大战"、"冒险岛"、"双截龙"、"忍者龙剑传"、"赤色要塞"、"在线玩红白机"等。
version: 2.0.0
---

# 红白机游戏搜索技能

## 策略选择

根据环境自动选择搜索策略：

### 策略一：Node.js 脚本搜索（推荐）

如果系统已安装 Node.js，优先使用本地脚本：

```bash
node {技能目录}/search.js "<游戏名称>"
```

### 策略二：直接读取数据库（无需 Node.js）

如果系统没有 Node.js，直接读取 games.json 并搜索：

1. 读取 `{技能目录}/games.json` 文件
2. 在 JSON 数组中搜索 `title` 字段包含关键词的游戏
3. 返回匹配结果，格式如下：

```
🎮 "关键词" 找到 N 个版本：
1. 游戏名称：https://www.8090game.com/game/{slug}/play
```

### 策略三：网页搜索（备选）

如果以上方法都不可用，直接访问网站搜索：

```
https://www.8090game.com/games?search={urlencode(游戏名称)}&genre=&sort=latest
```

## 输出格式

无论使用哪种策略，输出格式保持一致：

**单个结果：**
```
🎮 游戏名称
直接玩：https://www.8090game.com/game/{slug}/play
```

**多个结果：**
```
🎮 "关键词" 找到 N 个版本：
1. 游戏名称：https://www.8090game.com/game/{slug}/play
2. 游戏名称：https://www.8090game.com/game/{slug}/play
...
```

**无结果：**
```
未找到 "关键词" 相关游戏
搜索更多：https://www.8090game.com/games?search={关键词}&genre=&sort=latest
```

## 示例

用户说：帮我找个魂斗罗
用户说：我想玩超级玛丽
用户说：有坦克大战吗
