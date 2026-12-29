import { getCollection } from "astro:content";
import { type Node, type Seal } from "../../components/ChapterNode.astro";


const byOrder = (
  a: { data: { order: number } },
  b: { data: { order: number } },
) => a.data.order - b.data.order;
const chapters = (await getCollection("chapters")).sort(byOrder);
const characters = (await getCollection("characters")).sort(byOrder);
const emblems = (await getCollection("emblems")).sort(byOrder);

const sealItems: Record<string, { icon: string; href: string }> = {
  大师证: { icon: "/src/assets/items/MasterSeal.png", href: "/guides/seal" },
  转职证: { icon: "/src/assets/items/ChangeSeal.png", href: "/guides/seal" },
};

const getSeals = (masterCount: string, promotionCount: string): Seal[] =>
  [
    ["大师证", masterCount],
    ["转职证", promotionCount],
  ]
    .filter(([, count]) => count !== "0")
    .map(([name, count]) => ({
      label: count === "无限购买" ? `${name}（无限购买）` : `${name} ×${count}`,
      ...sealItems[name],
    }));

// 1. Check the references of chapters ids. If the parent node is not found, print the error message.
const ids = new Set(chapters.map((c) => c.id));
const check = (what: string, ref: string) => {
  if (!ids.has(ref)) console.error(`chapters.csv 里没有「${ref}」（${what})`);
};
chapters.forEach(
  (c) => c.data["父节点"] && check(`${c.id} 的父节点`, c.data["父节点"]),
);
characters.forEach((c) => check(`角色 ${c.id} 的章节id`, c.data["章节id"]));
emblems.forEach((e) => check(`纹章士 ${e.id} 的章节id`, e.data["章节id"]));

// Convert type
const typeTrans: Record<string, string> = {
  主线: "main",
  外传: "paralogue",
  神龙之章: "divine",
  邪龙之章: "xenologue",
};

// 2. Create a map of chapter id which helps build the tree faster.
// The Emblems avatars img are stored by character name. If they share a ring (e.g., "Kurobu/Rufurei"), take the first character.
const mapFunc = (c: (typeof chapters)[number]): [string, Node] => [
  c.id,
  {
    id: c.id,
    type: typeTrans[c.data["类型"]],
    name: c.data["章节名称"],
    title: c.data["章节标题"],
    place: c.data.place,
    objective: c.data.objective,
    defeat: c.data.defeat,
    beginningLog:
      c.data.beginning_log_fallback || c.data.beginning_log_official,
    reward: c.data["奖励"],
    seals: getSeals(c.data["大师证数量"], c.data["转职证数量"]),
    newChars: characters
      .filter((ch) => ch.data["章节id"] === c.id)
      .map((ch) => ({
        id: ch.id,
        name: ch.data["角色名称_简中"],
        img: ch.data["头像"],
      })),
    newEmblems: emblems
      .filter((e) => e.data["章节id"] === c.id)
      .map((e) => ({
        name: e.data["纹章士"],
        img: `src/assets/emblems/${e.data["纹章士"].split("/")[0]}.webp`,
      })),
    returnEmblems: emblems
      .filter((e) => e.data["回归章节id"] === c.id)
      .map((e) => ({
        name: e.data["纹章士"],
        img: `src/assets/emblems/${e.data["纹章士"].split("/")[0]}.webp`,
      })),
    children: [],
    chain: [],
  },
];
const chaptersMap = new Map<string, Node>(chapters.map(mapFunc));

// 3. Attach the paralogue to its parent node as children
// Attach the divine chapters to its parent node as children
// Attach the xenologue chapters to its parent node as chain
chapters.forEach((c) => {
  if (c.data["类型"] === "外传")
    chaptersMap.get(c.data["父节点"])!.children.push(chaptersMap.get(c.id)!);
  // Attach the divine chapters.
  else if (c.data["类型"] === "神龙之章")
    chaptersMap.get(c.data["父节点"])!.children.push(chaptersMap.get(c.id)!);
  // Attach the xenologue chapters as chain which is displayed as a list.
  // All xenologue chapters are attached to the chain of chapter "ch6".
  else if (c.data["类型"] === "邪龙之章")
    chaptersMap.get("ch6")!.chain.push(chaptersMap.get(c.id)!);
});


// 4. Select the main chapters as the main list from the map.
// Others are childrens or chains. The way of displaying them is like treating them as comments.
const mainChapters = chapters
  .filter((c) => c.data["类型"] === "主线")
  .map((c) => chaptersMap.get(c.id)!);

const paralogueChapters = chapters
  .filter((c) => c.data["类型"] === "外传")
  .map((c) => chaptersMap.get(c.id)!);

const divineChapters = chapters
  .filter((c) => c.data["类型"] === "神龙之章")
  .map((c) => chaptersMap.get(c.id)!);

const xenologueChapters = chapters
  .filter((c) => c.data["类型"] === "邪龙之章")
  .map((c) => chaptersMap.get(c.id)!);

export { chapters, mainChapters as mainTimeline, mainChapters, paralogueChapters, divineChapters, xenologueChapters };