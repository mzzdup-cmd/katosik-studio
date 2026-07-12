import type { Dictionary } from "./types";

export const zh: Dictionary = {
  meta: {
    title: "katosik studio — Ozon 与 Wildberries 商品卡片 redesign",
    description:
      "将过时的商品卡片升级为现代、高转化的视觉设计。专注 Ozon 与 Wildberries 平台。",
    ogTitle: "katosik studio — 电商平台商品卡片设计",
    ogDescription:
      "用现代视觉替代信息过载的排版。让商品卡片更高级、更好卖。",
  },
  header: {
    cases: "案例",
    approach: "方法",
    pricing: "合作方案",
    reviews: "客户评价",
    clientPackage: "客户资料包",
    telegram: "Telegram 联系",
    cta: "免费试稿",
    switchToZh: "中文",
    switchToRu: "RU",
  },
  footer: {
    telegram: "Telegram",
    wechat: "微信",
    email: "邮箱",
  },
  hero: {
    eyebrow: "电商平台商品卡片 redesign",
    title: "让商品看起来更贵、卖得更好",
    subtitle:
      "为 Wildberries 与 Ozon 做卡片 redesign。深入分析产品，提炼核心卖点，转化为高转化视觉。",
    casesCta: "查看案例",
    testCta: "获取免费试稿",
    sliderHint: "拖动滑块对比",
  },
  beforeAfter: {
    title: "买家在几秒内做决定",
    subtitle: "通过真实项目展示 redesign 后，商品感知如何改变。",
    before: "改前",
    after: "改后",
    changed: "主要变化",
    beforeAlt: (title) => `${title} — 改前`,
    afterAlt: (title) => `${title} — 改后`,
    cases: {
      peeler: {
        title: "削皮器",
        category: "家居",
        negatives: [
          "呈现不够专业",
          "产品价值被元素淹没",
          "拉低商品档次",
        ],
        positives: [
          "定位清晰",
          "突出核心卖点",
          "现代厨房视觉风格",
        ],
      },
      cream: {
        title: "祛痘霜",
        category: "美妆",
        negatives: [
          "视觉元素令人不适",
          "构图过于拥挤",
          "难以建立产品信任",
        ],
        positives: [
          "干净的美妆视觉",
          "强调使用效果",
          "药妆级品牌感",
        ],
      },
      nightlight: {
        title: "镜面小夜灯",
        category: "家居",
        negatives: [
          "缺乏情感表达",
          "核心效果未呈现",
          "首图吸引力不足",
        ],
        positives: [
          "强烈的情感冲击",
          "呈现无限镜像效果",
          "首图极具吸引力",
        ],
      },
    },
  },
  whyOld: {
    title: "买家用眼睛做选择",
    typical: "典型商品卡片",
    after: "redesign 之后",
    typicalAlt: "典型商品卡片 — 厨房纸巾",
    afterAlt: "redesign 之后 — 厨房纸巾",
    negatives: ["视觉噪音", "难以理解产品价值", "缺乏信任感", "廉价外观"],
    positives: [
      "每张幻灯片一个核心信息",
      "优势表达清晰",
      "现代设计风格",
      "提升购买信任",
    ],
  },
  redesignApproach: {
    title: "我的 redesign 思路",
    subtitle:
      "每个项目不是从「好看」开始，而是先找到买家选择这款产品的理由。",
    caseLabel: (n) => `案例 ${n}`,
    closing:
      "所以我从不从设计直接入手。先找到购买理由，再将其转化为视觉语言。",
    stepLabels: {
      task: "任务",
      insight: "发现",
      solution: "方案",
      result: "结果",
    },
    cases: {
      peeler: {
        title: "削皮器",
        imageAlt: "削皮器 — redesign 主图",
        steps: [
          {
            label: "任务",
            text: "产品在数百个同类中看起来像廉价的厨房小工具。",
          },
          {
            label: "发现",
            text: "买家买的不是削皮器，而是快速做沙拉、配菜和晚餐的解决方案。",
          },
          {
            label: "方案",
            text: "首图聚焦「卷心菜细丝」效果，去掉多余信息，展示使用结果。",
          },
          {
            label: "结果",
            text: "卡片看起来像独立厨房品牌，而非普通 marketplace 商品。",
          },
        ],
      },
      cream: {
        title: "祛痘霜",
        imageAlt: "祛痘霜 — redesign 主图",
        steps: [
          { label: "任务", text: "卡片信息过载，难以建立信任。" },
          {
            label: "发现",
            text: "买家想看到的不是皮肤问题，而是使用后的效果。",
          },
          {
            label: "方案",
            text: "围绕清洁、护理和药妆感构建视觉体系。",
          },
          {
            label: "结果",
            text: "卡片被感知为品牌级护肤产品。",
          },
        ],
      },
      nightlight: {
        title: "镜面小夜灯",
        imageAlt: "镜面小夜灯 — redesign 主图",
        steps: [
          { label: "任务", text: "产品核心效果藏在卡片深处。" },
          { label: "发现", text: "买家买的不是灯，而是氛围和情感。" },
          { label: "方案", text: "首屏直接展示无限镜像效果。" },
          {
            label: "结果",
            text: "形成强烈 wow 效应，提升点击与停留。",
          },
        ],
      },
    },
  },
  cases: {
    title: "案例",
    subtitle: "每个项目 — 从找到核心卖点到完成最终视觉",
    filterAll: "全部",
    categories: {
      beauty: "美妆",
      home: "家居",
      kitchen: "厨房",
      storage: "收纳",
      care: "护理",
    },
    badges: {
      redesign: "Redesign",
      newLaunch: "新品上架",
      ctrGrowth: "CTR 提升",
      wildberries: "Wildberries",
      ozon: "Ozon",
    },
    slidesCount: (n) => `${n} 张幻灯片`,
    slidesLabel: "幻灯片",
    fixesLabel: "改进了什么",
    benefitsLabel: "突出的优势",
    slideAlt: (title, n) => `${title} — 第 ${n} 张`,
    items: {
      "thermo-mug": {
        title: "保温杯",
        fixes: [
          "未突出保温效果",
          "材质与容量表达不足",
          "在同类中缺乏辨识度",
        ],
        benefits: [
          "长时间保温",
          "密封盖不漏水",
          "适合通勤与办公",
          "高级运动风格视觉",
        ],
      },
      "mirror-nightlight": {
        title: "镜面小夜灯",
        fixes: [
          "核心效果藏在卡片内",
          "缺乏情感表达",
          "首图吸引力不足",
        ],
        benefits: [
          "首图呈现无限镜像效果",
          "温馨氛围感",
          "强烈 wow 效应",
          "适合送礼场景",
        ],
      },
      "acne-cream": {
        title: "祛痘霜",
        fixes: [
          "视觉元素令人不适",
          "构图过于拥挤",
          "难以建立产品信任",
        ],
        benefits: [
          "干净的美妆视觉",
          "强调使用效果",
          "药妆级品牌感",
          "清晰的幻灯片结构",
        ],
      },
      "kitchen-towels": {
        title: "厨房纸巾",
        fixes: [
          "面料质感与厚度不明显",
          "缺少厨房使用场景",
          "套装呈现单调",
        ],
        benefits: [
          "高吸水性",
          "厚实柔软面料",
          "适合日常使用",
          "整洁家居视觉",
        ],
      },
      "storage-cofr": {
        title: "收纳箱",
        fixes: [
          "未展示空间尺度",
          "容量难以理解",
          "包装视觉廉价",
        ],
        benefits: [
          "紧凑收纳",
          "厚实面料与可靠拉链",
          "适合衣柜与层架",
          "整洁无视觉噪音",
        ],
      },
      "stretch-cream": {
        title: "妊娠纹修复霜",
        fixes: [
          "过于医疗化、缺乏情感",
          "未聚焦护理效果",
          "在同类中定位模糊",
        ],
        benefits: [
          "关注身体变化期的肌肤护理",
          "柔和质地、适合日常使用",
          "值得信赖的美妆视觉",
          "清晰的使用步骤",
        ],
      },
      peeler: {
        title: "削皮器",
        fixes: [
          "视觉噪音",
          "未突出使用效果",
          "在竞争中失去辨识度",
        ],
        benefits: [
          "卷心菜细丝效果",
          "二合一工具",
          "快速备料",
          "现代厨房视觉",
        ],
      },
      "kitchen-funnel": {
        title: "厨房漏斗",
        fixes: [
          "看起来像小配件",
          "缺少使用场景",
          "未突出便捷与安全",
        ],
        benefits: [
          "倒液不洒不漏",
          "适合瓶罐使用",
          "厨房收纳方便",
          "简洁功能型视觉",
        ],
      },
      "foot-scraper": {
        title: "足部去角质器",
        fixes: [
          "视觉呈现令人不适",
          "未突出护理效果",
          "品质感不足",
        ],
        benefits: [
          "温和足部护理",
          "适合家用",
          "强调光滑与舒适",
          "沉稳护理系视觉",
        ],
      },
      "storage-container": {
        title: "储物保鲜盒",
        fixes: [
          "密封性与容量不明显",
          "缺少储存示例",
          "与竞品呈现雷同",
        ],
        benefits: [
          "透明盒身、内容一目了然",
          "紧密盒盖、无异味",
          "适合冰箱尺寸",
          "整洁厨房风格",
        ],
      },
    },
  },
  approach: {
    title: "我的方法",
    subtitle: "不只是好看的图片 — 而是将商品转化为高转化视觉的系统流程",
    steps: [
      { title: "产品分析", description: "研究产品、品类与竞品" },
      { title: "找到购买理由", description: "提炼买家愿意付费的核心优势" },
      { title: "卡片结构", description: "规划幻灯片 — 每张一个核心信息" },
      { title: "视觉概念", description: "确定设计风格与方向" },
      { title: "最终设计", description: "结合反馈完成定稿" },
    ],
  },
  pricing: {
    title: "合作方案",
    subtitle: "价格取决于幻灯片数量、产品复杂度与工作量。",
    note: "最终报价将在了解产品后单独商议。",
    plans: [
      {
        name: "基础版",
        price: "990 ₽ 起",
        description: "商品卡片 redesign，含结构与视觉优化。",
      },
      {
        name: "标准版",
        price: "2 990 ₽ 起",
        description: "完整项目：竞品分析 + 多套视觉方案。",
      },
      {
        name: "加急版",
        price: "3 990 ₽ 起",
        description: "12 小时内（或更快）完成卡片设计与结构优化。",
      },
      {
        name: "定制版",
        price: "价格面议",
        description: "适合多 SKU、品牌项目与大型需求。",
      },
    ],
  },
  reviews: {
    title: "客户评价",
    subtitle: "来自真实客户的反馈",
    rating: "5.0",
    ratingLabel: "客户评价",
    starsAria: "满分 5 分",
    items: [
      {
        text: "非常完美！设计和文案都按需求完成。会继续合作。快速且高质量。非常感谢！",
        author: "Elizaveta",
        projectType: "名片设计",
      },
      {
        text: "一切顺利。沟通顺畅、理解到位，讲解清晰。合作愉快，强烈推荐。",
        author: "Sergey",
        projectType: "名片设计",
      },
      {
        text: "工作非常负责，强烈推荐。与 Ekaterina 合作轻松舒适。",
        author: "客户",
        projectType: "商品卡片",
      },
      {
        text: "卡片看起来明显更高级、更清晰。回复快，修改到位，结果满意。",
        author: "客户",
        projectType: "Wildberries 卡片 redesign",
      },
      {
        text: "喜欢这种工作方式：先理清卖点，再做干净现代的视觉。",
        author: "客户",
        projectType: "包装设计",
      },
    ],
  },
  about: {
    title: "关于我",
    photoAlt: "Ekaterina — 电商平台商品卡片设计师",
    paragraphs: [
      "我叫 Ekaterina。",
      "从事商品卡片设计超过 3 年，帮助 Wildberries 与 Ozon 卖家在竞争中脱颖而出。自 2023 年起接单。",
      "对我来说，设计不只是好看的图片。我会研究产品、分析竞品，找到买家选择该产品的核心理由。",
      "我的目标：让卡片清晰、现代、有说服力，在买家心中提升产品价值。",
    ],
    highlights: [
      "3 年以上经验",
      "500+ 完成设计",
      "Wildberries 与 Ozon",
      "专注转化率与产品感知",
    ],
  },
  cta: {
    title: "聊聊您的项目？",
    subtitle: "发送产品链接或图片，获取卡片设计方案。",
    telegram: "Telegram 联系",
    wechat: "微信联系",
    email: "发送邮件",
    note: "本人回复，通常当天答复。",
    copyWechat: "复制微信号",
    copiedWechat: "已复制",
  },
  clientPackage: {
    title: "客户资料包",
    subtitle: "合作启动文档：Welcome Book、公开要约与最新价格表。",
    sections: {
      "welcome-book": {
        emoji: "📘",
        title: "Welcome Book",
        description: "了解工作室、工作流程以及合作中可以期待什么。",
        pageAlt: (page) => `Welcome Book — 第 ${page} 页`,
      },
      "public-offer": {
        emoji: "📄",
        title: "公开要约",
        description: "KATOSIK STUDIO 服务条款的法律文件。",
        pageAlt: (page) => `公开要约 — 第 ${page} 页`,
      },
      pricing: {
        emoji: "💰",
        title: "价格表",
        description: "工作室最新套餐与合作形式。",
        pageAlt: (page) => `价格表 — 第 ${page} 页`,
      },
    },
  },
};
