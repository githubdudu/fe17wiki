# Fire Emblem Engage Wiki

Build with Astro and Tailwind CSS.

## Data source
### Data from xlsx file

数据源是《火焰之纹章 Engage》在线数据表 xlsx（约 100 MB，不进仓库）。xlsx 更新后运行：

```sh
python3 scripts/x2c.py <xlsx路径> list                                  # 查看 sheet 编号
python3 scripts/x2c.py <xlsx路径> src/data/characters.csv 2 --clean    # 角色表
python3 scripts/x2c.py selftest                                         # 自检
```

/mnt/c/Users/dd/Desktop/fe17engage_data.xlsx

the target folder should be src/data

## data cleaning
1. Remove blank headers
2. Most of time, second row is headers
3. Deal with merged cells if any
4. Add index column if not present
5. Some rows served as group names or types. Delete these rows and add columns to indicate the group or type.

# Plan & Progress
[x] Home page
  [x] Characters
  [] Classes
  [] Emblems
  [] Chapters
[x] Character list
  [] Add name trivial information
  [] Mobile layout
[x] Classes list
  [] Mobile layout
[x] Skills list
  [] grid layout
[x] Emblems list
  [x] DLC tag
  [x] Filter by chapter and DLC
[] Chapters list
  [x] Mine chapters data from github
  [x] Add log, emblems, characters
  [x] Add Chapter list on Chapter pages
  [] Add return emblems
  [] Add Master Seal, items info to the Chapters
  [] Add individual Chapter pages
  [x] Chapters timeline
  [x] DLC tag
[x] Add engrave page
  [x] DLC tag
  [x] Filter by chapter and DLC
[] Items list page
  [x] Weapons
  [x] Staves
  [x] Consumables
  [] Materials
  [] Food Ingredients
  [] Miscellaneous
  [] Meals
  [] Key items
  [] engage weapons
[] Material List page
[] Tools
  [x] Team builder

## Miscellaneous
[x] Remove non-english comments
[x] Add meta data for all pages
[x] Fonts for Simplified Chinese and Numbers
[x] Use Astro fonts import

## Tasks queue
1. Chapter walk through
2. Key items on each chapter

## Chapters Plan
// <p>胜利条件/Objectives</p>
// <p>失败条件/Defeat</p>
// <p>地点/Place</p>
// <p>奖励</p>
// <p>新角色</p>
// <p>新纹章士</p>
// <p>回归纹章士</p>
// <p>可获得物品</p>
// <p>日志开始begining log</p>
// <p>故事概要plot</p>
// 可出场人数p
// 敌人数量统计

## Map to Master 大师证
第六章外传：秘密地旅行商人，地图下方靠右边宝箱可获取
第七章击败敌方boss奥尔坦希亚后可掉落获取
第八章结束后，道具店可购买，限1次
第十章击败敌方BOSS后可掉落获取
第十一章击败敌方弓箭手后可掉落获取
第十一章结束后，道具店可购买，限2次
第十二章保护其中一位村民NPC并通关后可获得
第十三章结束后，道具店可购买，限2次
第十四章结束后，道具店可购买，限2次
第十六章击败敌方玛伦后可掉落获取
第十六章结束后，道具店可购买，限2次
第十七章击败敌方最终BOSS可掉落获取
第十七章结束后，道具店可无限购买
第四弹DLC邪龙之章通关奖励（×1）

## Name trivial information
The names of many characters in Engage can be sorted into themes, largely organized based on nationality. Many of the words used for character names are French in origin, as with the names of many unique weapons. Many of these names' meanings are more apparent in Japanese than in other languages.[clarification needed]
Characters from Firene have names derived from fashion brands, such as Celine and Louis Vuitton.
Characters from Brodia have names derived from gemstones, such as diamonds and sapphires. Alcryst's name derives from crystal, a structure that is often used synonymously.
Characters from Elusia have names derived from flowering plants, such as marigolds and lindens.
Characters from Solm have names derived from Italian dessert dishes, such as tiramisu and affogato.
The Four Hounds' names are derived from colors, such as sepia and mauve.
Characters associated with dragons have names derived from words associated with light and darkness, such as lumiere and sombre.