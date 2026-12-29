import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { parse } from "csv-parse/sync";

const csvSchema = <const Headers extends readonly string[]>(headers: Headers) => {
  const fields = Object.fromEntries(
    headers.map((header) => [header, z.string()]),
  ) as { [Key in Headers[number]]: z.ZodString };

  return z.object({ ...fields, order: z.number() });
};

const characters = defineCollection({
  loader: file('src/data/characters.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema([
    "id", "章节id", "头像", "分组", "所属势力", "角色名称_简中", "角色名称_英文", "评级", "初始职业", "加入章节", "加入条件", "个人特技", "详细说明", "初始武器资质",
    "个人成长率_HP", "个人成长率_力量", "个人成长率_魔力", "个人成长率_技巧", "个人成长率_速度", "个人成长率_幸运", "个人成长率_防守", "个人成长率_魔防", "个人成长率_体格", "个人成长率_合计",
    "初始能力值_LV", "初始能力值_HP", "初始能力值_力量", "初始能力值_魔力", "初始能力值_技巧", "初始能力值_速度", "初始能力值_幸运", "初始能力值_防守", "初始能力值_魔防", "初始能力值_体格", "初始能力值_移动", "初始能力值_初始SP", "初始能力值_初始武器等级", "初始能力值_内置等级",
  ]),
})

const skills = defineCollection({
  loader: file('src/data/skills.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema(["序号", "id", "特技类型", "图标", "特技名称", "详细效果说明", "战斗类型加成", "角色要求", "兵种要求", "纹章士", "牵绊等级", "继承SP", "备注"]),
})

const classes = defineCollection({
  loader: file('src/data/classes.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema([
    "序号", "id", "分类", "兵种名称", "兵种级别", "基础移动", "基础武器熟练度/必要资质", "兵种可习得特技", "特技说明",
    "兵种成长率补正_HP", "兵种成长率补正_力量", "兵种成长率补正_魔力", "兵种成长率补正_技巧", "兵种成长率补正_速度", "兵种成长率补正_幸运", "兵种成长率补正_防守", "兵种成长率补正_魔防", "兵种成长率补正_体格", "兵种成长率补正_总和",
    "兵种上限数值_HP", "兵种上限数值_力量", "兵种上限数值_魔力", "兵种上限数值_技巧", "兵种上限数值_速度", "兵种上限数值_幸运", "兵种上限数值_防守", "兵种上限数值_魔防", "兵种上限数值_体格", "兵种上限数值_总和", "战斗类型", "战斗类型说明", "备注",
  ]),
})

const emblems = defineCollection({
  loader: file('src/data/emblems.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema(["序号", "id", "章节id", "回归章节id", "纹章士", "声优", "简介", "加入章节", "加入条件", "登场作品", "满级能力加成"]),
})

const chapters = defineCollection({
  loader: file('src/data/chapters.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema(["序号", "id", "类型", "章节名称", "章节标题", "父节点", "解锁条件", "奖励", "备注", "place", "beginning_log_official", "beginning_log_fallback", "objective", "defeat", "大师证数量", "转职证数量"]),
})

const engraves = defineCollection({
  loader: file('src/data/engraves.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, order: i })),
    }
  ),
  schema: csvSchema(["序号", "分类", "id", "刻印", "图标", "威力", "重量", "命中", "必杀", "回避", "必避", "availablility"]),
})

const emblemBonds = defineCollection({
  loader: file('src/data/emblem-bonds.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, id: String(i), order: i })),
    }
  ),
  schema: csvSchema(["序号", "纹章士", "牵绊等级", "类型", "名称", "详细说明", "继承SP", "备注", "id"]),
})

const items = defineCollection({
  loader: file('src/data/items.csv',
    {
      parser: (text) =>
        parse<Record<string, string>>(text, { columns: true, bom: true, skip_empty_lines: true })
          .map((r, i) => ({ ...r, id: String(i), order: i })),
    }
  ),
  // table header of items.csv
  // columns with lower case names are merged data from cn and en language. Upper case columns are original attributes from the Item_dump.xml.
  schema: csvSchema(["key", "cn_name", "en_name", "help", "Tutorial", "Aid", "Kind", "group", "UseType", "WeaponAttr", "Icon", "Endurance", "Power", "Weight", "RangeI", "RangeO", "Distance", "Hit", "Critical", "Avoid", "Secure", "Enhance.Hp", "Enhance.Str", "Enhance.Tech", "Enhance.Quick", "Enhance.Luck", "Enhance.Def", "Enhance.Magic", "Enhance.Mdef", "Enhance.Phys", "Enhance.Move", "GrowRatio.Hp", "GrowRatio.Str", "GrowRatio.Tech", "GrowRatio.Quick", "GrowRatio.Luck", "GrowRatio.Def", "GrowRatio.Magic", "GrowRatio.Mdef", "GrowRatio.Phys", "GrowRatio.Move", "Price", "WeaponLevel", "RodType", "RodExp", "RateArena", "ShootEffect", "HitEffect", "CannonEffect", "AttackMotion", "OverlapTerrain", "EquipCondition", "Flag", "EquipSids", "PassiveSids", "GiveSids", "AddTarget", "AddRange", "AddType", "AddPower", "AddSids", "AddEffect", "AddHelp", "HighRankItem"])
})

export const collections = { characters, skills, classes, emblems, chapters, engraves, emblemBonds, items };