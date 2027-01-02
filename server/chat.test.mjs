import { test } from "node:test";
import assert from "node:assert/strict";
import { localReply, newChat, rememberReply } from "../chat/conversation.js";
import { createGuide } from "../chat/guide.js";
import { readReply, researchInterests } from "./deepseek.mjs";

function conversation() {
  const chat = newChat({ researchInterests });
  return question => {
    const result = localReply(chat, question, "test-id");
    if (result) return result;
    rememberReply(chat, question, "normal");
    return { reply: "normal" };
  };
}

test("the guide and the preview quote the full Research Interests paragraph", () => {
  assert.equal(researchInterests, "Theoretical physics, quantum information theory, quantum computing, and quantum machine learning.");
  for (const query of [
    "What are his research interests?", "Hi Rannie, what is Zhuoran interested in?",
    "His research?", "What fields does he study?", "Does he have an interest in quantum computing?",
    "What are his research interests beyond LLM-PTP?", "他的研究方向是什么？", "他对什么感兴趣？",
    "Quantum machine learning?", "Does he study theoretical physics?"
  ]) {
    assert.equal(createGuide("test-id", researchInterests)(query).reply, researchInterests);
    assert.equal(conversation()(query).reply, researchInterests);
  }
});

test("interests are ordinary replies, separate from plans, projects, and hobbies", () => {
  const ask = createGuide("test-id", researchInterests);
  assert.match(ask("His winter research plans?").reply, /plans to work/);
  assert.match(ask("His research projects?").reply, /wave packets/);
  assert.match(ask("His hobbies?").reply, /Teamfight/);
  assert.match(ask("LLM-PTP paper?").reply, /submitted/);
  assert.equal(ask("His research interests?").reply, researchInterests);
  assert.match(ask("His research interests?").reply, /pass/);
  assert.match(ask("Who is his favorite physicist?").reply, /electron/);
  assert.equal(ask("Research interests").reply, researchInterests);
});

test("project names take precedence over generic paper and research questions", () => {
  const cases = [
    ["What is the dragon washbasin paper about?", /accepted.*standing waves.*four jets/, /LLM|submitted/],
    ["Hi Rannie, 龙洗论文讲了什么？", /Physics Experiment.*washbasin/, /LLM/],
    ["Has his LLM-PTP paper been accepted?", /first student author.*submitted.*IEEE Transactions on Computers/, /accepted/],
    ["他的 TC 论文呢？", /LLM-PTP.*submitted/, /washbasin/],
    ["What papers has Zhuoran published?", /accepted.*washbasin.*LLM-PTP.*submitted/, /published/],
    ["Compare the dragon washbasin and LLM-PTP", /accepted.*washbasin.*LLM-PTP.*submitted/, /published/],
    ["His PINN research project?", /wave packets/, /LLM/]
  ];
  for (const [query, expected, excluded] of cases) {
    const answer = createGuide("test-id", researchInterests)(query).reply;
    assert.match(answer, expected);
    assert.doesNotMatch(answer, excluded);
    assert.equal(conversation()(query).reply, answer);
  }
  assert.equal(conversation()("Can you review my paper?").reply, "normal");
});

test("UESTC research questions distinguish the internship from general interests and the paper", () => {
  for (const query of ["What is his research focus at UESTC?", "他在电子科大的研究方向是什么？"]) {
    const answer = createGuide("test-id", researchInterests)(query).reply;
    assert.match(answer, /AI Systems & Computer Architecture.*Gang Liu.*UESTC/);
    assert.equal(conversation()(query).reply, answer);
  }
  assert.match(conversation()("His UESTC paper?").reply, /LLM-PTP.*submitted/);
});

test("internships distinguish past work from the expected placement and count as ordinary turns", () => {
  for (const ask of [createGuide("test-id", researchInterests), conversation()]) {
    assert.match(ask("What internships has Zhuoran done?").reply, /TAL.*AI Systems & Computer Architecture at UESTC.*expects.*Central South University.*2027/);
    assert.match(ask("他在中南大学的实习研究什么？").reply, /expects.*quantum information theory.*Zhian Jia/);
  }
  const ask = conversation();
  assert.match(ask("What did he do during his GPU–PIM internship?").reply, /Gang Liu.*UESTC/);
  assert.match(ask("TAL internship?").reply, /Think Academy.*2026/);
  assert.match(ask("His papers?").reply, /pass/);
  assert.equal(ask("How can I contact him about his paper?").action, "email");
});

test("the static guide answers five questions, declines the sixth, and resets on either hidden conversation", () => {
  const ask = createGuide("test-id", researchInterests);
  function checkLimit() {
    assert.match(ask("What's your name?").reply, /Rannie/);
    assert.match(ask("Tell me sth").reply, /quantum information theory over winter break/);
    assert.match(ask("His hobbies?").reply, /Teamfight/);
    assert.match(ask("His blog?").reply, /essays/);
    assert.match(ask("LLM-PTP?").reply, /has been submitted/);
    assert.match(ask("What's next?").reply, /pass/);
    assert.match(ask("One more?").reply, /pass/);
  }
  checkLimit();
  assert.match(ask("Who is his favourite physicist?").reply, /electron/);
  assert.match(ask("idk").reply, /notation/);
  assert.equal(ask("Dirac?").action, "motto");
  checkLimit();
  assert.equal(ask("WeChat?").action, "email");
  assert.match(ask("Another way?").reply, /WeChat ID/);
  assert.notEqual(createGuide("test-id")("yes").reply, "test-id");
  assert.equal(ask("Yes please").reply, "test-id");
  checkLimit();
});

test("the local DeepSeek preview still refuses the third miss until a hidden conversation starts", () => {
  const ask = conversation();
  assert.equal(ask("What does he like about physics?").reply, "normal");
  assert.equal(ask("Can you draft an email for me?").reply, "normal");
  assert.match(ask("What about a joke?").reply, /pass/);
  assert.match(ask("Please?").reply, /pass/);
  assert.equal(ask("How can I reach him?").action, "email");
  assert.equal(ask("Where is he studying?").reply, "normal");
  assert.equal(ask("And what subject?").reply, "normal");
  assert.match(ask("Who is his favorite physicist?").reply, /electron/);
  assert.equal(ask("Is he a student?").reply, "normal");
});

test("clues lead to the existing motto dialog without giving away the name", () => {
  const ask = conversation();
  const clues = [
    ask("Which physicist does Zhuoran admire most?"),
    ask("Einstein?"),
    ask("One more hint, please."),
    ask("Just tell me the answer!")
  ];
  assert.match(clues[0].reply, /relativistic/);
  assert.match(clues[1].reply, /⟨φ\|ψ⟩/);
  assert.match(clues[2].reply, /fermions/);
  for (const clue of clues) assert.doesNotMatch(clue.reply, /dirac|狄拉克/i);
  assert.equal(ask("Is it P. A. M. Dirac?").action, "motto");
});

test("short replies advance only an active puzzle, including after two ordinary turns", () => {
  const ask = conversation();
  assert.equal(ask("idk").reply, "normal");
  assert.equal(ask("tell me sth").reply, "normal");
  assert.match(ask("who is his favorite physicist").reply, /electron/);
  assert.match(ask("idk").reply, /⟨φ\|ψ⟩/);
  assert.match(ask("IDK either…").reply, /fermions/);
  assert.match(ask("Still lost").reply, /last clue/);
  assert.equal(ask("Paul Dirac?").action, "motto");
  assert.equal(ask("idk").reply, "normal");
});

test("arbitrary guesses, clarification, switching, and leaving the puzzle", () => {
  const ask = conversation();
  const start = () => ask("Who's his favorite physicist?");
  start();
  assert.match(ask("Could it be Lise Meitner?").reply, /notation/);
  assert.match(ask("What does that mean?").reply, /fermions/);
  assert.equal(ask("Where does he study?").reply, "normal");
  assert.equal(ask("idk").reply, "normal");
  start();
  assert.equal(ask("How can I reach him?").action, "email");
  assert.match(ask("Something faster?").reply, /WeChat/);
  assert.match(ask("idk").reply, /yes or no/);
  assert.match(start().reply, /electron/);
  assert.match(ask("我不太懂").reply, /notation/);
  assert.match(ask("Stop guessing").reply, /leave it/);
  assert.equal(ask("Yes").reply, "normal");
});

test("an unsolved puzzle eventually ends instead of repeating its final clue", () => {
  const ask = conversation();
  ask("Who is his favorite physicist?");
  for (const message of ["I don't know", "dunno", "no idea"]) ask(message);
  assert.equal(ask("idk").action, "motto");
  assert.equal(ask("idk").reply, "normal");
});

test("the email and a separate confirmation must precede the ID", () => {
  const ask = conversation();
  assert.equal(ask("Yes").reply, "normal");
  assert.equal(ask("Just give me his WeChat ID!").action, "email");
  assert.match(ask("Any other way?").reply, /WeChat ID\?/);
  assert.equal(ask("Yes, please!").reply, "test-id");
  assert.equal(ask("Yes").reply, "normal");
  assert.equal(ask("How do I get in touch?").action, "email");
  assert.match(ask("Anything else?").reply, /WeChat ID\?/);
  assert.doesNotMatch(ask("No, thanks.").reply, /test-id/);
});

test("an unrelated turn, a different chat or a negative reply cannot confirm", () => {
  const ask = conversation();
  ask("Contact details?");
  ask("Another way?");
  assert.equal(conversation()("Yes").reply, "normal");
  assert.equal(ask("What is his major?").reply, "normal");
  assert.equal(ask("Yes").reply, "normal");
  assert.equal(ask("我想联系他").action, "email");
  assert.match(ask("还有其他方式吗？").reply, /WeChat/);
  assert.doesNotMatch(ask("Yes, but don't share it.").reply, /test-id/);
});

test("local replies and the private ID never enter the model history", () => {
  const chat = newChat();
  for (const q of ["Contact?", "How else?", "Yes"]) localReply(chat, q, "test-id");
  assert.deepEqual(chat.history, []);
  assert.equal(localReply(chat, "Who’s his favourite physicist?", "test-id").reply.includes("electron"), true);
  assert.equal(localReply(chat, "狄拉克", "test-id").action, "motto");
});

// Deliberately fragment every SSE event, including multi-byte characters.
async function stream(tokens, end = true) {
  const events = tokens.map(content => "data: " + JSON.stringify({ choices: [{ delta: { content } }] }) + "\r\n\r\n");
  const bytes = new TextEncoder().encode(": heartbeat\n" + events.join("") + (end ? "data: [DONE]\n" : ""));
  const body = new ReadableStream({
    start(controller) {
      for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
      controller.close();
    }
  });
  let text = "";
  for await (const part of readReply(body)) text += part;
  return text;
}

test("split UTF-8, split names and interrupted streams", async () => {
  assert.equal(await stream(["He", "’s ", "a student."]), "He’s a student.");
  assert.doesNotMatch(await stream(["Di", "rac"]), /dirac/i);
  await assert.rejects(stream(["Hello"], false), /Incomplete stream/);
});
