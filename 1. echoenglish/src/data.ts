import { Scenario, VocabWord, UserStats, ConversationTurn } from "./types";

export const INITIAL_STATS: UserStats = {
  streak: 7,
  minutesCompleted: 15,
  minutesGoal: 20,
  overallScore: 85,
  pronunciationScore: 82,
  dailyGoalProgressPercent: 75,
};

export const INITIAL_VOCAB_WORDS: VocabWord[] = [
  {
    id: "v1",
    word: "Eloquence",
    phonetic: "/ˈel.ə.kwəns/",
    translation: "雄辩; 口才",
    status: "New",
    source: "From AI Practice (May 20)",
    date: "2026-05-20",
    example: "She made an eloquent appeal for support.",
    exampleTranslation: "她作了雄辩的呼吁以争取支持。"
  },
  {
    id: "v2",
    word: "Pragmatic",
    phonetic: "/præɡˈmæt.ɪk/",
    translation: "务实的; 实事求是的",
    status: "Review",
    source: "From AI Practice (May 18)",
    date: "2026-05-18",
    example: "We need a pragmatic approach to the problem.",
    exampleTranslation: "我们需要以务实的方法来解决这个问题。"
  },
  {
    id: "v3",
    word: "Meticulous",
    phonetic: "/məˈtɪk.jə.ləs/",
    translation: "细致的; 一丝不苟的",
    status: "Review",
    source: "From AI Practice (May 15)",
    date: "2026-05-15",
    example: "Many hours of meticulous preparation went into making this event.",
    exampleTranslation: "为准备这次活动，付出了许多小时的一丝不苟的工作。"
  },
  {
    id: "v4",
    word: "Out of the blue",
    phonetic: "Idiom",
    translation: "出乎意料地; 突然",
    status: "Mastered",
    source: "From AI Practice (May 20)",
    date: "2026-05-20",
    example: "One day, completely out of the blue, she announced she was leaving.",
    exampleTranslation: "有一天，完全是出乎意料地，她宣布她要走了。"
  }
];

export const SCENARIOS: Scenario[] = [
  {
    id: "s1",
    title: "Ordering Pizza",
    subtitle: "Practice ordering your favorite pizza and handling common requests in a restaurant.",
    level: "A1 Beginner",
    duration: 5,
    turnsCount: 12,
    unlocked: true,
    category: "Travel",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7nf8iXQ4PRM-NZftgOUA66RCbbQlaAYZk5xcQrYW92h7c-zEGDFNRYLY-Ky8YxwGqiXsZrnNxs_KKPu4iCaL6IwZxmZ-zi_CAPwE-2OX62LSy5NHZpL89kSQgqhLDxowDYPRKiZy1_bIuaUT_LA8t7c_mtBpsBpyRIrevGDpXf5oY-XY0a6K0o4e1hMQHEj0RGik09VaYw3MpXFMnYnuj0aCF6ApaGXh2dLNrS6V7Xbt58uj18kbWIddHAk2LjsnzZNbhnfUgYWvK",
    about: "Practice ordering your favorite pizza and handling common requests in a restaurant setting. This simulation covers greetings, toppings, sizing, and payment.",
    sampleDialogue: [
      {
        id: "d1",
        speaker: "AI Waiter",
        text: "Hello! What can I get for you today?",
        translation: "你好！今天你想点些什么？"
      },
      {
        id: "d2",
        speaker: "You",
        text: "I'd like a large pepperoni pizza, please.",
        translation: "我想要一个大号美国腊肠比萨，谢谢。"
      },
      {
        id: "d3",
        speaker: "Alternative Expression",
        text: "I would like to order a pizza.",
        translation: "我想订购一个比萨。"
      }
    ],
    proTip: {
      title: "Pro Tip",
      description: "\"I'd like...\" is more polite than \"I want...\" in service settings!"
    }
  },
  {
    id: "s2",
    title: "Check-in Assistance",
    subtitle: "Navigating travel hurdles at the counter.",
    level: "B1 Intermediate",
    duration: 8,
    turnsCount: 20,
    unlocked: true,
    category: "Travel",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCweEB7Rr4QMIoRyLVKK5nJ-kqfQjtPqWNfuzGmeVG7LNR6Xmg2XXk1YQBBbJsV9hto5KUR16nYyGBgnfyepjP-7oJQ0MR-2y2B3KxAGoTFIiox2ymylEKED3DkgXPICZzuxvAEzAUwSGketG2A4IrTg2sduVIahdVddJQTiNQOvlZ2vjwIvdPSDcOdigEUFKenm4aMOODxAh0bLIg7l2u4FLvXReOM4V1n1NIyu0bNSSXzXdFXyJ4LmLqlsZN6lHjWDjWQPY1OiYXI",
    about: "Interact with airline personnel with assurance, check your bags, ask about seat upgrades, and manage gate changes confidently.",
    sampleDialogue: [
      {
        id: "da1",
        speaker: "AI Waiter", // acting as staff
        text: "Good morning! May I have your passport and booking reference, please?",
        translation: "早上好！请给我您的护照和预订指引，谢谢。"
      },
      {
        id: "da2",
        speaker: "You",
        text: "Here you go. Is this flight on time?",
        translation: "给您。这次航班准点吗？"
      }
    ],
    proTip: {
      title: "Upgrade Strategy",
      description: "Ask politely for a window seat using: 'Would it be possible to get a window seat, please?'"
    }
  },
  {
    id: "s3",
    title: "Salary Negotiation",
    subtitle: "Navigate mock discussions with Human Resources.",
    level: "C1 Advanced",
    duration: 12,
    turnsCount: 25,
    unlocked: false,
    minLevelToUnlock: 15,
    category: "Business",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyQfR_iI28CFfCSIlxwDYTD4cnftHsXt4w2UAwqnk0IxOSGyGGEDwfuUVYmq3KN5_H-uyE3UM0yivQkM20PQYxSoLIyOEfKC5sxqY8wp-NoRXzrX3XC2S07dLrxWlEBDHta2CtFerHIOQkDMaqchlKXmzQvwlgvT8AJF_3Hu3lz8qmfKFWsNrbRQW2gLraPisQkCsSDWX2T2GMGTc2gvH1xut0HEXusGY0Ux7GsWLXYhj3kxSfK-eQ-4ElFKBhus5rbBEAvfIf9ytY",
    about: "Perfect salary negotiation vocabulary, including benefits, variable performance bonuses, equity, and relocation costs.",
    sampleDialogue: []
  },
  {
    id: "s4",
    title: "Coffee Shop Ordering",
    subtitle: "Ordering delicious custom drinks.",
    level: "A1 Beginner",
    duration: 4,
    turnsCount: 8,
    unlocked: true,
    category: "Social",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqs8j6ZH3PA1NvSHCMpErBoDhAEZrrw-4Qkz_3vRjqZcSEK22Q_2lPeKHrb8Re4wjhV8Fv6P--pIFCGc9MamnrgpU-dyRHKf4bV74xtduZCD_21C6Vm65Ty6N1kpZS4ys17WnuyK3QLM8_4qPQ3jc3LKb5-4mKAGcjl2placPn4dhcFOVEqH6SZ6YkpBNqV55b6yVXVVJGqj0U3fdtD8OtaeCyhgtm0U0xGU9nbx0HmzNxmaCSroKJ6OpJK4zbguzAX_B3EYW0pICh",
    about: "Learn how to ask for milks variants, cup sizes, sugar preferences, pastries pairings, and make contactless transaction payments.",
    sampleDialogue: []
  },
  {
    id: "s5",
    title: "Job Interview",
    subtitle: "A professional walk-through of your past experience.",
    level: "C1 Advanced",
    duration: 15,
    turnsCount: 30,
    unlocked: true,
    category: "Business",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcyDjcv7ZxG0nznsih__QcrLMH1DwCPqiFn1Ps28sQCipwD29o6jb6Nz48jYWW3ZuTMO9kXKvKSJ3bRXc1H9_V9WqGChggc22I3Ni_-GUtupcbvIFcjGmKUkB0vdSIoOIPVJu9enFNz2QhTMlyWhR0THUsB3EkelZMWjQnShLwNGAHEN8PDvlqOh3rl_o8C663J-pWNITaWwBa3DsQJ4eAKWIt5z6NB4icbZN3ai9tcOzV5jJqHYnGUOT5AuiuwapbHOJwjJLY4uh4",
    about: "Answer common tricky behavior interview questions, structure replies clearly with the STAR method (Situation, Task, Action, Result) in English.",
    sampleDialogue: []
  }
];

export const PRESET_DIALOGUE_TURNS: ConversationTurn[] = [
  {
    id: "pt1",
    sender: "ai",
    text: "That's wonderful! Can you tell me more about your favorite hobby and why you enjoy it?",
    translation: "太棒了！你能告诉我更多关于你最喜欢的爱好以及你为什么喜欢它吗？",
    showTranslation: false
  },
  {
    id: "pt2",
    sender: "user",
    text: "I really like photografy because it helps me capture moments.",
    translation: "我真的很喜欢摄影，因为它可以帮助我捕捉瞬间。",
    spellingCorrection: {
      wrong: "photografy",
      correct: "photography",
      type: "spelling",
      message: "Spelling: photography"
    }
  },
  {
    id: "pt3",
    sender: "ai",
    text: "Photography is a great creative outlet. What's the best photo you've ever taken?",
    translation: "摄影是一个伟大的创意发泄渠道。你拍过的最好的照片是什么？",
    showTranslation: false
  }
];

export const STARTER_SUGGESTIONS = [
  "I once took a photo of...",
  "My favorite amateur theme is landscapes...",
  "I enjoy shooting black and white photos because...",
];
