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
[X] Chapters list
  [x] Mine chapters data from github
  [x] Add log, emblems, characters
  [x] Add Chapter list on Chapter pages
  [x] Add return emblems
  [x] Add Master Seal, items info to the Chapters
  [x] Chapters timeline
  [x] DLC tag
[x] Add engrave page
  [x] DLC tag
  [x] Filter by chapter and DLC
[x] Items list page
  [x] Weapons
  [x] Staves
  [x] Consumables
  [x] Materials
  [x] Food Ingredients
  [x] Miscellaneous
  [x] Meals
  [x] Key items
  [x] engage weapons
[] Tools
  [x] Team builder
[] Guide
  [] individual Chapter Walkthrough
    []
    []
[] exploit game data dump Items list
  [x] アイテム sheet 441
  [] カテゴリ sheet 16 类别
  [] 錬成 冶炼 sheet 540
  [] Name="進化" Count="96">
  [] Name="相性" Count="20"> 武器克制
  [] Name="アクセサリ" Count="99" 服装
  []  Name="贈り物" Count="46">  礼物
  [] エンゲージ武器強化" Count="168" 契约武器强化


## Miscellaneous
[x] Remove non-english comments
[x] Add meta data for all pages
[x] Fonts for Simplified Chinese and Numbers
[x] Use Astro fonts import

## Tasks queue
1. Chapter walk through [chapter 琳，艾克，16章]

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


## Name trivial information
The names of many characters in Engage can be sorted into themes, largely organized based on nationality. Many of the words used for character names are French in origin, as with the names of many unique weapons. Many of these names' meanings are more apparent in Japanese than in other languages.[clarification needed]
Characters from Firene have names derived from fashion brands, such as Celine and Louis Vuitton.
Characters from Brodia have names derived from gemstones, such as diamonds and sapphires. Alcryst's name derives from crystal, a structure that is often used synonymously.
Characters from Elusia have names derived from flowering plants, such as marigolds and lindens.
Characters from Solm have names derived from Italian dessert dishes, such as tiramisu and affogato.
The Four Hounds' names are derived from colors, such as sepia and mauve.
Characters associated with dragons have names derived from words associated with light and darkness, such as lumiere and sombre.