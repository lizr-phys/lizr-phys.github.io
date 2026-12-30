const hints = [
  "He wrote a relativistic wave equation for the electron.",
  "He introduced the notation behind ⟨φ|ψ⟩. Look familiar?",
  "His name follows Fermi’s in a distribution that describes how fermions fill energy levels.",
  "That’s my last clue. Who’s your guess?"
];

const email = "You can email him at lizr.phys@gmail.com.";
const refused = "I’ll pass. Find an Easter egg to get me talking again.";

export function newChat({ ordinaryLimit = 2, researchInterests } = {}) {
  return { step: "", history: [], ordinaryLimit, researchInterests };
}

function normalize(input) {
  return input.normalize("NFKC").toLowerCase().replace(/[’']/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function asksAboutResearchInterests(text) {
  if (/\b(?:research|academic|scientific) (?:interests?|areas?|fields?|directions?|focus|topics?)\b|研究兴趣|科研兴趣|研究方向|研究领域|学术兴趣/.test(text)) return true;
  if (/\b(hobbies|hobby|outside|spare time|free time)\b|业余|爱好/.test(text)) return false;
  if (/\b(interested in|interests?|fields? of study|areas? of expertise|speciali[sz]es?|speciali[sz]ation)\b|感兴趣|学术方向/.test(text)) return true;
  if (/\b(winter|plans?|papers?|publications?|projects?|internships?|llm|gpu|pim|pinns?|physlib|washbasin)\b|寒假|计划|实习|论文|项目/.test(text)) return false;
  if (/^(?:(?:what about|how about|does (?:he|zhuoran) study) )?(?:theoretical physics|quantum (?:computing|machine learning|information(?: theory)?)|量子计算|理论物理|量子机器学习|量子信息理论)$/.test(text)) return true;
  return /\b(research|researching|researches|(?:his|your|zhuorans|which|what) fields?|focus(?:es)? on|(?:branch|branches|areas?) of physics)\b|研究|科研|学术领域/.test(text);
}

function aboutPhysicist(text) {
  const person = /\b(physicists?|scientists?)\b|物理学家|科学家/.test(text);
  const favorite = /\b(favou?rites?|fave?|admire[sd]?|looks? up to|likes?|loves?|inspire[sd]?|respects?|hero|idol|role model)\b/.test(text)
    || /喜欢|喜歡|欣赏|崇拜|敬佩|仰慕|钦佩|崇敬/.test(text);
  const puzzle = /\b(motto|signature)\b|签名/.test(text) && /\b(question|answer|hint|clue|riddle)\b|答案|提示|问题/.test(text);
  return (person && favorite) || puzzle || /\bphysics (hero|idol|role model)\b/.test(text);
}

function aboutContact(text) {
  return /\b(we ?chat|weixin|phone number|in touch|get (?:a ?)?hold of|reach out|contacted|contact (?:with|info|information|details|methods?|options?|address))\b/.test(text)
    || /\b(?:contact|reach|connect with|message|write to|talk to|speak to|dm) (?:him|you|li|anoddy|zhuoran)\b/.test(text)
    || /\bcontacts?$|\b(his|your|zhuorans|lis|anoddys) contacts?\b|\b(?:he|zhuoran) be reached\b/.test(text)
    || (/\b(e ?mail|gmail)\b/.test(text) && !/\b(write|compose|draft|format) (?:an? |the )?e ?mail\b/.test(text))
    || /联系|聯絡|微信|邮箱|邮件|怎么找他/.test(text);
}

const followUp = /^(?:more|another|anything else|what else|go on|tell me more|please|继续|还有呢|还有吗|再来一个|更多)(?: please)?$/;
const contactFollowUp = /\b(other ways?|another way|other options?|alternatives?|instead|besides|apart from|only way|socials?|more direct|more personal|how else|faster|quicker|other channels?)\b|别的|其他|其它|还有|私人|换个/;
const decline = /^(?:no|nope|nah|not really|no thanks|no thank you|never mind|nevermind|不|不要|不用|算了|不是)$/;
const askForClue = /\b(hints?|clues?|another one|give up|his name|tell me who|the answer|who is (it|he|that)|who else|try again|the equation|the notation|the distribution)\b|提示|线索|再来|还有|猜不到|不知道|答案|是谁/;
const guess = /\bdirac\b|狄拉克/;
const exit = /^(?:stop|cancel|exit|quit|skip|done|forget it|never ?mind|thanks|thank you|no thanks|不猜了|退出|算了|谢谢)$|^(?:please )?(?:stop|end|skip) (?:the |this )?(?:game|quiz|riddle|puzzle|guessing)$/;
const switchTopic = /\b(new (?:topic|question)|change (?:the )?(?:subject|topic)|talk about something else|back to (?:normal|regular) chat|unrelated question)\b|换个话题|换个问题|正常聊天/;
const refersBack = /\b(what do you mean|what does (?:that|it) mean|explain (?:that|this|it)|another one|tell me more|say more|anything else|something else)\b/;
const question = /^(who|what|when|where|why|which|how|whose|whats|whos|wheres|hows|is|was|are|were|does|do|did|can|could|would|will|has|have|should)\b/;
const request = /^(tell me|show me|write|describe|explain|solve|summarize|translate|give me|help me|i want to know)\b/;

// Within a hidden conversation, a fragment is a reply to the last prompt.
// Only a clear new request should be handed to the general chat model.
function continuesStep(step, text) {
  if (switchTopic.test(text)) return false;
  if (followUp.test(text) || refersBack.test(text)) return true;
  if (typeof step === "number") {
    if (askForClue.test(text) || /^(?:who|whos that|whos he|what|tell me)$/.test(text)) return true;
    if (/^(?:(?:is|was) (?:it|that)|(?:could|can|might|would) (?:it|that) be|do you mean|are you thinking of)\b/.test(text)) return true;
    if (/^(?:how|what) about (?!his |her |the |him\b)\w+(?: \w+)?$/.test(text)) return true;
  } else if (contactFollowUp.test(text)) {
    return true;
  }
  const main = text.replace(/^(?:(?:ok|okay|so|then|and|please|btw|by the way|anyway) )+/, "");
  return !question.test(main) && !request.test(main)
    && !/^(?:请问|介绍|解释|帮我|告诉我|为什么|什么是|他在|他是|他有|他喜欢)/.test(text);
}

function affirmative(text) {
  const answer = text.replace(/ (please|thanks|thank you|i do|i would|go ahead|that would be great)$/, "");
  return /^(yes|yeah|yep|yup|y|sure|ok(?:ay)?|please|of course|absolutely|definitely|i do|i would|id love to|go ahead|please do)$/.test(answer)
    || /^(?:yes )?(?:i (?:want|would like) |id like )(?:it|(?:his )?we ?chat(?: id)?)$/.test(answer)
    || /^(?:yes )?(?:his )?we ?chat(?: id)?$/.test(answer)
    || /^(是|是的|好|好的|想|想要|对|对的|要|可以|没错|给我吧)$/.test(answer);
}

function hiddenReply(chat, text, wechat) {
  const step = chat.step;
  function hit(reply, next = "", action = "") {
    chat.step = next;
    chat.history.length = 0;
    return { reply, action };
  }

  const contact = step === "email" || step === "confirm";
  const guessing = typeof step === "number";
  const asking = aboutPhysicist(text);
  const requestingContact = aboutContact(text);
  if (step && exit.test(text)) return hit("Sure. We can leave it there.");
  if (step === "confirm" && affirmative(text)) return hit(wechat || email);
  if (contact && decline.test(text)) return hit("No problem. Email works too.");
  if (requestingContact || (contact && !asking && continuesStep(step, text))) {
    if (step === "confirm" && wechat) return hit("Should I share his WeChat ID? Please say yes or no.", "confirm");
    return contact && wechat
      ? hit("Would you like his WeChat ID?", "confirm")
      : hit(email, "email", "email");
  }

  if ((asking || guessing) && guess.test(text)) {
    return hit("Exactly. Try his name under the German motto.", "", "motto");
  }
  if (asking || (guessing && continuesStep(step, text))) {
    const index = guessing ? step : 0;
    if (index === hints.length) return hit("Try your guess under the German motto.", "", "motto");
    return hit(hints[index], index + 1);
  }
}

export function localReply(chat, input, wechat) {
  const text = normalize(input);
  const quoteInterests = chat.researchInterests && asksAboutResearchInterests(text)
    && !aboutContact(text) && !aboutPhysicist(text);
  if (!quoteInterests) {
    const hidden = hiddenReply(chat, text, wechat);
    if (hidden) return hidden;
  }
  chat.step = "";
  if (chat.history.length / 2 >= chat.ordinaryLimit) return { reply: refused };
  if (!quoteInterests) return null;

  // A verbatim answer is an ordinary turn. It neither unlocks nor resets the chat.
  rememberReply(chat, input, chat.researchInterests);
  return { reply: chat.researchInterests };
}

export function rememberReply(chat, question, answer) {
  chat.history.push({ role: "user", content: question }, { role: "assistant", content: answer });
}
