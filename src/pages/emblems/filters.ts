// Filter the emblems based on availability by each chapter
export const chapterList: { value: number; option: string }[] = [
  { value: 0, option: "全部" },
  { value: 1, option: "序章" },
  { value: 1, option: "第1章" },
  { value: 2, option: "第2章" },
  { value: 3, option: "第3章" },
  { value: 4, option: "第4章" },
  { value: 5, option: "第5章" },
  { value: 6, option: "第6章" },
  { value: 7, option: "第7章" },
  { value: 8, option: "第8章" },
  { value: 9, option: "第9章" },
  { value: 10, option: "第10章" },
  { value: 11, option: "第11章" },
  { value: 12, option: "第12章" },
  { value: 13, option: "第13章" },
  { value: 14, option: "第14章" },
  { value: 15, option: "第15章" },
  { value: 16, option: "第16章" },
  { value: 17, option: "第17章" },
  { value: 18, option: "第18章" },
  { value: 19, option: "第19章" },
  { value: 20, option: "第20章" },
  { value: 21, option: "第21章" },
  { value: 22, option: "第22章" },
  { value: 23, option: "第23章" },
  { value: 24, option: "第24章" },
  { value: 25, option: "第25章" },
  { value: 26, option: "第26章" },
];

// Check the availability of an emblem or its engrave in a specific chapter
export function availabilityCheck(chapterOption: string, emblemName: string): boolean {
  // null, undefined, or empty string means all chapters are available.
  if (!chapterOption) return true;
  const chapter: number = Number(chapterOption);

  if (chapter === 0) return true;
  switch (emblemName) {
    case "马尔斯":
      return (chapter >= 1 && chapter <= 10) || chapter > 22;
    case "西格尔特":
      return (chapter >= 3 && chapter <= 10) || chapter > 17;
    case "赛莉卡":
      return (chapter >= 4 && chapter <= 10) || chapter > 20;
    case "米卡雅":
      return (chapter >= 6 && chapter <= 10) || chapter > 19;
    case "里弗":
      return (chapter >= 8 && chapter <= 10) || chapter > 17;
    case "罗伊":
      return (chapter >= 8 && chapter <= 10) || chapter > 19;
    case "琳":
    case "露琪娜":
      return chapter >= 11;
    case "艾克":
      return chapter >= 13;
    case "贝雷特":
      return chapter >= 14;
    case "神威":
      return chapter >= 15;
    case "艾莉可":
      return chapter >= 16;
    case "琉尔":
      return chapter > 22;
    default:
      return chapter >= 7;
  }
}