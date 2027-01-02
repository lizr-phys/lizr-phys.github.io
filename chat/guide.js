import { localReply, newChat, rememberReply } from "./conversation.js?v=20270102-uestc";

// GitHub Pages has no application server. Only use public homepage facts here.
const introduction = "I’m Rannie, Zhuoran’s homepage guide. Ask me about his studies or his projects.";
const topics = [
  [/\b(who are you|your name|what are you)\b|你是谁/i, introduction],
  [/\b(llms?|ptp|gpu|pim|inference|decoding)\b/i,
    "He worked on GPU–PIM acceleration for language models. His LLM-PTP paper has been submitted to IEEE Transactions on Computers."],
  [/\b(physlib|lean|open source|github)\b|开源/i,
    "He contributes to Physlib, where he formalizes physics in Lean 4, including results on quantum angular momentum."],
  [/\bexperiments?\b|实验/i,
    "He used standing waves to explain why a traditional dragon washbasin shoots up four jets of water."],
  [/\bneural networks?\b|神经网络/i,
    "He used physics-informed neural networks to study how relativistic wave packets evolve over time."],
  [/\b(hobbies|hobby|games?|tft|conan|fun|free time|spare time)\b|爱好|游戏/i,
    "He enjoys a round of Teamfight Tactics or an episode of Detective Conan."],
  [/\b(olympiads?|programming|oi|oier|noip)\b|竞赛|编程/i,
    "He competed in programming contests before studying physics and won first prize in NOIP in 2017."],
  [/\b(nickname|anoddy)\b|昵称/i, "Zhuoran also goes by Anoddy."],
  [/\b(blog|posts?|essays?)\b|博客/i,
    "His blog includes essays, physics notes and a reflection on 2026. You’ll find it under Blog."],
  [/\b(plans?|winter|working on|next semester)\b|寒假|计划/i,
    "He plans to work on quantum information theory over winter break."],
  [/\bprojects?\b|项目/i,
    "His projects include physics-informed neural networks for relativistic wave packets and a study of the dragon washbasin."],
  [/\b(rannie|hi|hello|hey)\b|你好/i, introduction],
  [/\b(zhuoran|who is he|tell me|studies|study|major|education|university|school|physics)\b|卓然|他是谁|大学|专业/i,
    "Zhuoran Li studies physics at Qingdao University. He plans to work on quantum information theory over winter break."]
];

export function createGuide(wechat, researchInterests) {
  const chat = newChat({ ordinaryLimit: 5, researchInterests });
  return question => {
    const local = localReply(chat, question, wechat);
    if (local) return local;
    const topic = topics.find(([pattern]) => pattern.test(question));
    const reply = topic?.[1] || "I can help with Zhuoran’s homepage. Try asking about his research, hobbies or blog.";
    rememberReply(chat, question, reply);
    return { reply };
  };
}
