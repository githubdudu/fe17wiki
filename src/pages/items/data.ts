import { getCollection } from "astro:content";

// Astro collections
const itemsCollection = (await getCollection("items"))
  .sort((a, b) => a.data.order - b.data.order)
  .map((item) => item.data);

export const weaponGroups = [
  {
    hrefId: "weapon-swords",
    displayName: "武器-剑",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "1" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-lances",
    displayName: "武器-枪",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "2" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-axes",
    displayName: "武器-斧",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "3" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-bows",
    displayName: "武器-弓",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "4" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-daggers",
    displayName: "武器-小刀",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "5" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-tomes",
    displayName: "武器-魔道书",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "6" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "weapon-arts",
    displayName: "武器-体术",
    weapons: itemsCollection.filter(
      (item) => item.Kind === "8" && item.group !== "engage-weapon",
    ),
  },
];

export const itemGroups = [
  {
    hrefId: "staves",
    displayName: "道具-法杖",
    items: itemsCollection.filter(
      (item) => item.Kind === "7" && item.group !== "engage-weapon",
    ),
  },
  {
    hrefId: "consumables",
    displayName: "道具-消耗品",
    items: itemsCollection.filter(
      (item) => item.Kind === "10" && item.group === "",
    ),
  },
];

export const CONSUMABLE_DLC_PATCH = [
  {
    cn_name: "神秘包包",
    Endurance: 1,
    Price: 40000,
    help: "DLC新增。转职为附魔师。",
  },
  {
    cn_name: "魔法大炮",
    Endurance: 1,
    Price: 90000,
    help: "DLC新增。转职为魔法加农炮兵。",
  },
];

export const otherWeapons = [
  {
    hrefId: "weapon-others",
    displayName: "武器-其他",
    weapons: itemsCollection.filter((item) => item.Kind === "9"),
  },
];

export const weaponGroups2 = [
  {
    hrefId: "weapon-dragonstones",
    displayName: "武器-龙石（DLC）",
    weapons: itemsCollection.filter((item) => item.Kind === "101"),
  },
  {
    hrefId: "weapon-Blast",
    displayName: "武器-加农炮弹（DLC）",
    weapons: itemsCollection.filter((item) => item.Kind === "100"),
  },
  {
    hrefId: "weapon-candy",
    displayName: "糖果武器及异世界武器（DLC）",
    weapons: itemsCollection.filter((item) => item.Kind === "102"),
  },
  {
    hrefId: "weapon-swords-engage",
    displayName: "结合武器-剑",
    weapons: itemsCollection.filter((item) => item.Kind === "1" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-lances-engage",
    displayName: "结合武器-枪",
    weapons: itemsCollection.filter((item) => item.Kind === "2" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-axes-engage",
    displayName: "结合武器-斧",
    weapons: itemsCollection.filter((item) => item.Kind === "3" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-bows-engage",
    displayName: "结合武器-弓",
    weapons: itemsCollection.filter((item) => item.Kind === "4" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-daggers-engage",
    displayName: "结合武器-小刀",
    weapons: itemsCollection.filter((item) => item.Kind === "5" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-tomes-engage",
    displayName: "结合武器-魔道书",
    weapons: itemsCollection.filter((item) => item.Kind === "6" && item.group === "engage-weapon"),
  },
  {
    hrefId: "weapon-arts-engage",
    displayName: "结合武器-体术",
    weapons: itemsCollection.filter((item) => item.Kind === "8" && item.group === "engage-weapon"),
  },
  {
    hrefId: "staves-engage",
    displayName: "结合法杖",
    weapons: itemsCollection.filter((item) => item.Kind === "7" && item.group === "engage-weapon"),
  },
  {
     hrefId: "weapon-dragon-engage",
    displayName: "结合龙化武器（DLC）",
    weapons: itemsCollection.filter((item) => item.Kind === "103"),
  },
  {
    hrefId: "engage-item",
    displayName: "结合道具",
    weapons: itemsCollection.filter((item) => item.Kind == "10" && item.group === "engage-weapon"),
  }];


export const itemGroup2 = [
  {
    hrefId: "special",
    displayName: "特别道具",
    items: itemsCollection.filter((item) => item.Kind === "13" || item.Kind === "10" && item.group == "others")
  },
  {
    hrefId: "materials",
    displayName: "材料",
    items: itemsCollection.filter((item) => item.Kind === "10" && item.group === "material" || ["14", "15", "16"].includes(item.Kind)),
  },
  {
    hrefId: "food-ingredients",
    displayName: "食材",
    items: itemsCollection.filter((item) => item.Kind === "10" && item.group === "food")
  },
  {
    hrefId: "meals",
    displayName: "便当",
    items: itemsCollection.filter((item) => item.Kind === "10" && item.group === "bento")
  },
  {
    hrefId: "miscellaneous",
    displayName: "礼物",
    items: itemsCollection.filter((item) => item.Kind === "10" && item.group === "gift")
  },
];