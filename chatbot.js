  const chatWindow = document.getElementById('chatWindow');
  const chatForm = document.getElementById('chatForm');
  const userInput = document.getElementById('userInput');

  // ---- Conversation rules: each entry has patterns to match and possible replies ----
  const rules = [
    {
      patterns: [/\b(hi|hello|hey|yo|hiya|sup)\b/i],
      replies: ["Hey there! 👋 How's your day going?", "Hello! Good to see you.", "Hi! What's on your mind today?"]
    },
    {
      patterns: [/\bhow are you\b/i, /\bhow('?s| is) it going\b/i],
      replies: ["I'm doing well, thanks for asking! How about you?", "Feeling great — running smoothly today. And you?"]
    },
    {
      patterns: [/\b(good|fine|great|okay|ok|alright)\b.*\b(and you|you\?)?/i],
      replies: ["Glad to hear it! 😊", "That's great to hear!"]
    },
    {
      patterns: [/\bwhat('?s| is) your name\b/i, /\bwho are you\b/i],
      replies: ["I'm Jarvis, your friendly little chatbot!", "They call me Pebble. Nice to meet you!"]
    },
    {
      patterns: [/\b(thank you|thanks|thx|ty)\b/i],
      replies: ["You're very welcome!", "Anytime! 🙂", "Happy to help!"]
    },
    {
      patterns: [/\b(bye|goodbye|see you|later|cya)\b/i],
      replies: ["Goodbye! Take care 👋", "See you later!", "Bye for now — come back soon!"]
    },
    {
      patterns: [/\bjoke\b/i],
      replies: [
        "Why don't scientists trust atoms? Because they make up everything!",
        "I told my computer I needed a break, and it said no problem — it'll go to sleep.",
        "Why did the scarecrow win an award? Because he was outstanding in his field!"
      ]
    },
    {
      patterns: [/\b(weather)\b/i],
      replies: ["I can't check live weather yet, but I hope it's sunny where you are!"]
    },
    {
      patterns: [/\bhelp\b/i],
      replies: ["I'm just a simple demo chatbot — try saying hi, asking my name, or asking for a joke!"]
    },
    {
      patterns: [/\b(Jarvis|jarvis) wake up\b/i],
      replies: ["Is there any trouble !"]
    },
    {
      patterns: [/\bwhat can you do\b/i],
      replies: ["I can chat casually — greetings, small talk, jokes, and simple questions. Try me!"]
    }
  ];

  const fallbacks = [
    "Interesting — tell me more about that.",
    "Hmm, I'm not quite sure how to respond to that, but I'm listening!",
    "Got it. What else is on your mind?",
    "I see! Go on...",
    "That's a good point. Anything else you'd like to share?"
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getBotReply(text) {
    for (const rule of rules) {
      if (rule.patterns.some(p => p.test(text))) {
        return pick(rule.replies);
      }
    }
    return pick(fallbacks);
  }

  function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.classList.add('msg', sender);
    msg.textContent = text;
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.classList.add('typing');
    typing.id = 'typingIndicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    chatWindow.appendChild(typing);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function removeTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userInput.value = '';

    showTyping();
    const delay = 500 + Math.random() * 700;
    setTimeout(() => {
      removeTyping();
      const reply = getBotReply(text);
      addMessage(reply, 'bot');
    }, delay);
  });

  // Greet the user on load
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => addMessage("Hi! I'm Jarvis 🪨 — ask me anything or just say hello!", 'bot'), 400);
  });