// Intent definitions: all topics – jokes, love, exams, labs, fest, fees, etc.
const intents = [
  {
    tag: "greeting",
    patterns: ["hi", "hello", "hey", "yo", "whatsapp", "sup", "hii", "helo"],
    responses: [
      "Hey there! 😄 What’s up?",
      "Hello legend 👑 How can I help today?",
      "Yo bro 🙌 Ready to talk college, life or love? 😉"
    ]
  },
  {
    tag: "funny",
    patterns: ["joke", "funny", "make me laugh", "lol", "meme"],
    responses: [
      "Why did the student bring a ladder to college? Because they were going to high school 😂",
      "Exam hall: 1% writing, 99% looking at ceiling & praying 🙏🤣",
      "I was going to study… then WiFi said: ‘We need to talk’ 📶😜"
    ]
  },
  {
    tag: "motivation",
    patterns: ["motivate", "motivation", "sad", "low", "depressed", "tired"],
    responses: [
      "You didn’t come this far just to come this far 💪🔥",
      "Somebody is dreaming to be where you are now. Keep going champ 🌟",
      "You are not behind. You are just building a different story 🤍"
    ]
  },
  {
    tag: "love",
    patterns: ["love", "crush", "gf", "bf", "relationship", "heart"],
    responses: [
      "Your crush probably checks your status more than your marks 😌📱",
      "Love is risky… but replying to teacher’s mail late is riskier 😂",
      "Focus on yourself first 💖 The right person will love that version of you."
    ]
  },
  {
    tag: "subjects",
    patterns: ["subjects", "subject list", "courses", "syllabus"],
    responses: [
      "Common CS subjects: DSA, DBMS, OS, CN, OOP, ML, and Labs 🧠📚",
      "Pro tip: Don’t wait for ‘perfect time’ to start a subject… that time never comes 😅"
    ]
  },
  {
    tag: "lectures",
    patterns: ["lectures", "class timings", "classes", "timetable", "schedule"],
    responses: [
      "Classes usually start around 9:00 AM ⏰ and end by 4:30 PM.",
      "First hour of class = maximum sleepiness level 😴📖"
    ]
  },
  {
    tag: "labs",
    patterns: ["lab", "labs", "practicals", "lab timing"],
    responses: [
      "Lab sessions are where code breaks 20 times… and works once 💻🔥",
      "Finish lab records early, future you will say thank you 😅"
    ]
  },
  {
    tag: "exams",
    patterns: ["exam", "exams", "internal", "mid", "final", "test"],
    responses: [
      "Internals every 1–2 months, finals at end of semester 📚",
      "Remember: Even 1% study is better than 0%. Open the book bro 📖😄"
    ]
  },
  {
    tag: "fees",
    patterns: ["fees", "fee", "payment", "college fees"],
    responses: [
      "Fees are usually paid via online portal or accounts section 💳",
      "Students have 3 feelings: Hungry, Sleepy, and ‘Fee due’ panic 😭💸"
    ]
  },
  {
    tag: "fest",
    patterns: ["fest", "cultural", "events", "annual day", "college fest"],
    responses: [
      "Cultural fest = DJ, dance, food, selfies & memories 🎉📸",
      "College fest rule: 90% crowd near food stalls, 10% actually watching events 😜"
    ]
  },
  {
    tag: "attendance",
    patterns: ["attendance", "shortage", "present", "absent"],
    responses: [
      "Attendance < 75% = heart attack moment 💔😂",
      "Hack: Sit in first bench and nod. Teachers love that 😌"
    ]
  },
  {
    tag: "interesting",
    patterns: ["fun fact", "interesting", "tell me something", "fact"],
    responses: [
      "Fun fact: Your brain reads this message faster because it’s not in your textbook 😏📘",
      "Interesting: The more you talk about studying, the less you actually study 😆"
    ]
  },
  {
    tag: "goodbye",
    patterns: ["bye", "goodbye", "see you", "gn", "good night"],
    responses: [
      "Bye legend 👑 Don’t forget to drink water & touch your notes today 😄",
      "See you soon! Until then, keep grinding silently 💪",
      "Good night 🌙 Dream big, work bigger tomorrow ✨"
    ]
  }
];

// Add a message bubble to UI
function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");

  const row = document.createElement("div");
  row.className = `message-row ${sender}-row`;

  const bubble = document.createElement("div");
  bubble.className = `message ${sender}`;

  if (sender === "bot") {
    const avatar = document.createElement("img");
    avatar.src = "https://i.imgur.com/6o5xG8W.png";
    avatar.className = "avatar";
    row.appendChild(avatar);
  }

  bubble.textContent = text;
  row.appendChild(bubble);

  chatBox.appendChild(row);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Typing indicator
function showTyping() {
  const chatBox = document.getElementById("chat-box");
  const row = document.createElement("div");
  row.className = "message-row bot-row";
  row.id = "typing-row";

  const avatar = document.createElement("img");
  avatar.src = "https://i.imgur.com/6o5xG8W.png";
  avatar.className = "avatar";
  row.appendChild(avatar);

  const typingDiv = document.createElement("div");
  typingDiv.className = "message bot";

  const typingInner = document.createElement("div");
  typingInner.className = "typing";
  typingInner.textContent = "Noor AI is typing ";

  const dot1 = document.createElement("span");
  const dot2 = document.createElement("span");
  const dot3 = document.createElement("span");
  dot1.className = "typing-dot";
  dot2.className = "typing-dot";
  dot3.className = "typing-dot";

  typingInner.appendChild(dot1);
  typingInner.appendChild(dot2);
  typingInner.appendChild(dot3);
  typingDiv.appendChild(typingInner);
  row.appendChild(typingDiv);

  chatBox.appendChild(row);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function hideTyping() {
  const row = document.getElementById("typing-row");
  if (row) row.remove();
}

// Simple matching logic
function getResponse(text) {
  const lower = text.toLowerCase();

  for (const intent of intents) {
    for (const pattern of intent.patterns) {
      if (lower.includes(pattern)) {
        const res = intent.responses;
        return res[Math.floor(Math.random() * res.length)];
      }
    }
  }

  return "I didn’t fully get that 🤔 Try asking about: exams, fest, attendance, love, subjects, labs, fees, or say *joke* 😄";
}

// Send handler
function sendMessage() {
  const input = document.getElementById("user-input");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  showTyping();

  setTimeout(() => {
    hideTyping();
    const reply = getResponse(text);
    addMessage(reply, "bot");
  }, 900);
}

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// Events
document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// Initial greeting
window.onload = () => {
  addMessage("Hey! I’m Noor AI 🤖✨ Your student buddy. Ask me about exams, labs, fest, love, jokes, or life 😄", "bot");
};
