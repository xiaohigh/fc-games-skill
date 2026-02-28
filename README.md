# FC Games Skill

FC/NES 红白机游戏搜索 Claude Code Skill

## 功能

- 本地搜索 326 款经典红白机游戏
- 返回直接可玩的游戏链接
- 支持中文名称模糊搜索
- 支持多种策略（无需 Node.js 也可使用）

## 使用方法

### 策略一：Node.js 脚本搜索

```bash
node search.js "魂斗罗"
node search.js "超级玛丽"
node search.js "坦克"
```

### 策略二：直接读取数据库

直接读取 `games.json` 并搜索 `title` 字段。

### 策略三：网页搜索

```
https://www.8090game.com/games?search={关键词}
```

## 输出示例

```
🎮 "魂斗罗" 找到 5 个版本：
1. 魂斗罗（30命S弹）：https://www.8090game.com/game/contra-30-lives-s-shot/play
2. 魂斗罗（无敌版）：https://www.8090game.com/game/contra-invincible/play
3. 超级魂斗罗：https://www.8090game.com/game/super-contra/play
```

## 文件说明

| 文件 | 说明 |
|------|------|
| `skill.md` | Claude Code skill 定义文件 |
| `search.js` | Node.js 搜索脚本 |
| `games.json` | 326 款游戏数据库 |

## 数据来源

游戏数据来自 [8090game.com](https://www.8090game.com)
