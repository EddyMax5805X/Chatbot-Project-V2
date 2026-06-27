// This is an enhanced chatbot for practicing JavaScript
// Original concept from SuperSimpleDev: https://youtube.com/@SuperSimpleDev

export const Chatbot = {
  defaultResponses: {
    // ===== GREETINGS =====
    hello: `Hello! 👋 How can I help you today?`,
    "hi Hi": `Hi there! 👋 What can I do for you?`,
    "hey Hey": `Hey! 😊 What's up?`,
    "how are you": `I'm doing great! Thanks for asking! 🌟 How about you?`,
    "what's up": `Just here to help! What can I do for you? 😄`,

    // ===== GAMES =====
    "flip a coin": function () {
      const randomNumber = Math.random();
      if (randomNumber < 0.5) {
        return "Flipping coin... You got HEADS!";
      } else {
        return "Flipping coin... You got TAILS!";
      }
    },

    "roll a dice roll dice": function () {
      const diceResult = Math.floor(Math.random() * 6) + 1;
      return `🎲 Rolling dice... You got ${diceResult}!`;
    },

    "rock paper scissors": function () {
      const choices = ["rock", "paper", "scissors"];
      const computerChoice = choices[Math.floor(Math.random() * 3)];
      return `🎮 I chose ${computerChoice}! You choose rock, paper, or scissors next!`;
    },

    "lucky number": function () {
      const luckyNumber = Math.floor(Math.random() * 100) + 1;
      return `🍀 Your lucky number today is: ${luckyNumber}!`;
    },

    "guess the number": function () {
      // eslint-disable-next-line no-unused-vars
      const secretNumber = Math.floor(Math.random() * 100) + 1;
      return `🔮 I'm thinking of a number between 1 and 100. Try to guess it! (Say "my guess is [number]")`;
    },

    // ===== DATE & TIME =====
    "what is the date today what's the date": function () {
      const now = new Date();
      const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      const month = months[now.getMonth()];
      const day = now.getDate();
      const year = now.getFullYear();
      return `📅 Today is ${month} ${day}, ${year}`;
    },

    "what time is it what's the time": function () {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `⏰ The current time is ${hours}:${minutes}:${seconds}`;
    },

    "how many days until": function () {
      return `📅 Tell me a date (like "May 25, 2025") and I'll calculate the days until then!`;
    },

    // ===== MATH & CALCULATIONS =====
    "calculate add": function () {
      return `🧮 Sure! Tell me two numbers to add (like "add 5 and 10")`;
    },

    "calculate subtract": function () {
      return `🧮 Tell me two numbers to subtract (like "subtract 20 from 50")`;
    },

    "calculate multiply": function () {
      return `🧮 Tell me two numbers to multiply (like "multiply 7 and 8")`;
    },

    "calculate divide": function () {
      return `🧮 Tell me two numbers to divide (like "divide 100 by 5")`;
    },

    // ===== TEXT UTILITIES =====
    "count words": function () {
      return `📝 Tell me a sentence and I'll count the words!`;
    },

    "count characters": function () {
      return `🔤 Tell me some text and I'll count the characters!`;
    },

    "reverse text": function () {
      return `🔄 Tell me some text and I'll reverse it for you!`;
    },

    "uppercase lowercase": function () {
      return `🔤 Tell me some text and I'll convert it! (uppercase or lowercase)`;
    },

    // ===== GENERATOR =====
    "generate password": function () {
      const charset =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
      let password = "";
      for (let i = 0; i < 12; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
      }
      return `🔐 Generated secure password: ${password}`;
    },

    "random color": function () {
      const randomColor =
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0")
          .toUpperCase();
      return `🎨 Random color: ${randomColor}`;
    },

    "random name": function () {
      const firstNames = [
        "Alex",
        "Jordan",
        "Taylor",
        "Casey",
        "Morgan",
        "Riley",
        "Sam",
        "Quinn",
      ];
      const lastNames = [
        "Smith",
        "Johnson",
        "Williams",
        "Brown",
        "Jones",
        "Garcia",
        "Miller",
        "Davis",
      ];
      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      return `👤 Random name: ${firstName} ${lastName}`;
    },

    // ===== JOKES & FUN =====
    "tell me a joke": function () {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything! 😄",
        "What do you call a fake noodle? An impasta! 🍝",
        "Why did the developer go broke? Because he used up all his cache! 💻",
        "How many programmers does it take to change a light bulb? None, that's a hardware problem! 💡",
        "Why do Java developers wear glasses? Because they don't C#! 👓",
        "What's a programmer's favorite place to hang out? Foo Bar! 🍺",
        "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    },

    "tell me a fun fact": function () {
      const facts = [
        "🐙 Octopuses have three hearts!",
        "🍯 Honey never spoils and can last for thousands of years!",
        "🐢 Sea turtles cry to remove excess salt from their eyes!",
        "🧠 Your brain uses about 20% of your body's energy!",
        "⚡ Bananas are berries, but strawberries aren't!",
        "🌍 A day on Venus is longer than its year!",
        "👅 Your tongue is the only muscle that doesn't need an opposing muscle to function!",
        "☕ Honey contains all the nutrients needed for a healthy diet, including water!",
        "🦁 Lions sleep up to 20 hours a day!",
        "🌙 The moon is moving away from Earth at 3.8cm per year!",
      ];
      return facts[Math.floor(Math.random() * facts.length)];
    },

    "inspire me motivation": function () {
      const quotes = [
        "💪 Believe you can and you're halfway there! - Theodore Roosevelt",
        "🌟 The only way to do great work is to love what you do. - Steve Jobs",
        "🚀 It always seems impossible until it's done. - Nelson Mandela",
        "✨ Don't watch the clock; do what it does. Keep going. - Sam Levenson",
        "🎯 Success is not final, failure is not fatal. - Winston Churchill",
        "🌈 You are braver than you believe and stronger than you seem. - A.A. Milne",
        "💡 The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
      ];
      return quotes[Math.floor(Math.random() * quotes.length)];
    },

    // ===== THANKS =====
    "thank thanks thank you":
      "You're welcome! 😊 Let me know if you need anything else!",

    // ===== ABOUT =====
    "what can you do what are your abilities": function () {
      return `✨ I can do lots of things!\n\n 🎮 Games: flip a coin, roll a dice, rock paper scissors, lucky number\n⏰ Time: get today's date, what time is it\n🧮 Math: calculate (add, subtract, multiply, divide)\n📝 Text: count words, count characters, reverse text, uppercase/lowercase\n🎲 Generate: password, random color, random name\n😂 Fun: tell me a joke, fun fact, inspire me\n\nJust ask me anything! 😄`;
    },

    "hello chatbot hi chatbot": `Hey! I'm here to help! 🤖 Ask me what I can do!`,
  },

  additionalResponses: {},

  // Store for conversation context (optional, for future enhancements)
  conversationHistory: [],

  unsuccessfulResponse: `Sorry, I didn't quite understand that. 🤔 Try asking me to flip a coin, roll a dice, tell you a joke, or ask "what can you do" to see all my abilities!`,

  emptyMessageResponse: `Sorry, it looks like your message is empty. 😅 Please send a message and I'll help you!`,

  addResponses: function (additionalResponses) {
    this.additionalResponses = {
      ...this.additionalResponses,
      ...additionalResponses,
    };
  },

  processMessage: function (message) {
    // Convert to lowercase for processing
    const lowerMessage = message.toLowerCase().trim();

    // Mathematical operations
    if (lowerMessage.includes("add") && lowerMessage.includes("and")) {
      const numbers = lowerMessage.match(/\d+/g);
      if (numbers && numbers.length >= 2) {
        const sum = parseInt(numbers[0]) + parseInt(numbers[1]);
        return `➕ ${numbers[0]} + ${numbers[1]} = ${sum}`;
      }
    }

    if (lowerMessage.includes("subtract") && lowerMessage.includes("from")) {
      const numbers = lowerMessage.match(/\d+/g);
      if (numbers && numbers.length >= 2) {
        const difference = parseInt(numbers[1]) - parseInt(numbers[0]);
        return `➖ ${numbers[1]} - ${numbers[0]} = ${difference}`;
      }
    }

    if (lowerMessage.includes("multiply") && lowerMessage.includes("and")) {
      const numbers = lowerMessage.match(/\d+/g);
      if (numbers && numbers.length >= 2) {
        const product = parseInt(numbers[0]) * parseInt(numbers[1]);
        return `✖️ ${numbers[0]} × ${numbers[1]} = ${product}`;
      }
    }

    if (lowerMessage.includes("divide") && lowerMessage.includes("by")) {
      const numbers = lowerMessage.match(/\d+/g);
      if (numbers && numbers.length >= 2 && parseInt(numbers[1]) !== 0) {
        const quotient = (parseInt(numbers[0]) / parseInt(numbers[1])).toFixed(
          2,
        );
        return `÷ ${numbers[0]} ÷ ${numbers[1]} = ${quotient}`;
      } else if (numbers && parseInt(numbers[1]) === 0) {
        return `⚠️ Can't divide by zero!`;
      }
    }

    // Text operations
    if (lowerMessage.includes("count words") && lowerMessage.length > 15) {
      const text = message
        .substring(message.toLowerCase().indexOf("count words") + 11)
        .trim();
      const wordCount = text
        .split(/\s+/)
        .filter((word) => word.length > 0).length;
      return `📊 That text contains ${wordCount} word(s)!`;
    }

    if (lowerMessage.includes("count characters") && lowerMessage.length > 17) {
      const text = message
        .substring(message.toLowerCase().indexOf("count characters") + 16)
        .trim();
      const charCount = text.length;
      return `🔤 That text contains ${charCount} character(s)!`;
    }

    if (lowerMessage.includes("reverse") && lowerMessage.length > 7) {
      const text = message
        .substring(message.toLowerCase().indexOf("reverse") + 7)
        .trim();
      const reversed = text.split("").reverse().join("");
      return `🔄 Reversed: "${reversed}"`;
    }

    if (
      (lowerMessage.includes("uppercase") ||
        lowerMessage.includes("to upper")) &&
      lowerMessage.length > 9
    ) {
      const text = message
        .substring(
          message.toLowerCase().indexOf("uppercase") > -1
            ? message.toLowerCase().indexOf("uppercase") + 9
            : message.toLowerCase().indexOf("to upper") + 8,
        )
        .trim();
      return `🔤 UPPERCASE: "${text.toUpperCase()}"`;
    }

    if (
      (lowerMessage.includes("lowercase") ||
        lowerMessage.includes("to lower")) &&
      lowerMessage.length > 9
    ) {
      const text = message
        .substring(
          message.toLowerCase().indexOf("lowercase") > -1
            ? message.toLowerCase().indexOf("lowercase") + 9
            : message.toLowerCase().indexOf("to lower") + 8,
        )
        .trim();
      return `🔤 lowercase: "${text.toLowerCase()}"`;
    }

    // Days until calculation
    if (lowerMessage.includes("days until")) {
      const dateMatch = message.match(/(\w+\s+\d+,?\s+\d{4})/);
      if (dateMatch) {
        const targetDate = new Date(dateMatch[0]);
        const today = new Date();
        const timeDiff = targetDate - today;
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        if (daysDiff > 0) {
          return `📅 There are ${daysDiff} days until ${dateMatch[0]}!`;
        } else if (daysDiff < 0) {
          return `📅 That date was ${Math.abs(daysDiff)} days ago!`;
        } else {
          return `📅 That's today!`;
        }
      }
    }

    return null; // No specific processing matched
  },

  getResponse: function (message) {
    if (!message) {
      return this.emptyMessageResponse;
    }

    // Store in conversation history
    this.conversationHistory.push(message);

    // First, try to process special cases
    const processedResponse = this.processMessage(message);
    if (processedResponse) {
      return processedResponse;
    }

    // Combine default and additional responses
    const responses = {
      ...this.defaultResponses,
      ...this.additionalResponses,
    };

    const { ratings, bestMatchIndex } = this.stringSimilarity(
      message,
      Object.keys(responses),
    );

    const bestResponseRating = ratings[bestMatchIndex].rating;
    if (bestResponseRating <= 0.3) {
      return this.unsuccessfulResponse;
    }

    const bestResponseKey = ratings[bestMatchIndex].target;
    const response = responses[bestResponseKey];

    if (typeof response === "function") {
      return response();
    } else {
      return response;
    }
  },

  getResponseAsync: function (message) {
    return new Promise((resolve) => {
      // Simulate a slight delay for a more natural feel
      setTimeout(() => {
        resolve(this.getResponse(message));
      }, 500);
    });
  },

  compareTwoStrings: function (first, second) {
    first = first.replace(/\s+/g, "");
    second = second.replace(/\s+/g, "");

    if (first === second) return 1;
    if (first.length < 2 || second.length < 2) return 0;

    let firstBigrams = new Map();
    for (let i = 0; i < first.length - 1; i++) {
      const bigram = first.substring(i, i + 2);
      const count = firstBigrams.has(bigram) ? firstBigrams.get(bigram) + 1 : 1;
      firstBigrams.set(bigram, count);
    }

    let intersectionSize = 0;
    for (let i = 0; i < second.length - 1; i++) {
      const bigram = second.substring(i, i + 2);
      const count = firstBigrams.has(bigram) ? firstBigrams.get(bigram) : 0;

      if (count > 0) {
        firstBigrams.set(bigram, count - 1);
        intersectionSize++;
      }
    }

    return (2.0 * intersectionSize) / (first.length + second.length - 2);
  },

  stringSimilarity: function (mainString, targetStrings) {
    const ratings = [];
    let bestMatchIndex = 0;

    for (let i = 0; i < targetStrings.length; i++) {
      const currentTargetString = targetStrings[i];
      const currentRating = this.compareTwoStrings(
        mainString,
        currentTargetString,
      );
      ratings.push({ target: currentTargetString, rating: currentRating });
      if (currentRating > ratings[bestMatchIndex].rating) {
        bestMatchIndex = i;
      }
    }

    const bestMatch = ratings[bestMatchIndex];

    return {
      ratings: ratings,
      bestMatch: bestMatch,
      bestMatchIndex: bestMatchIndex,
    };
  },

  // New utility methods
  clearHistory: function () {
    this.conversationHistory = [];
    return "✅ Conversation history cleared!";
  },

  getHistory: function () {
    return this.conversationHistory;
  },
};

// Define the randomUUID() function if it doesn't exist.
function uuidPolyfill() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
    /[xy]/g,
    function (char) {
      const randomNumber = (Math.random() * 16) | 0;
      const result = char === "x" ? randomNumber : (randomNumber & 0x3) | 0x8;
      return result.toString(16);
    },
  );
}

// This code allows Chatbot to be used in both the browser and
// in NodeJS. This is called UMD (Universal Module Definition).
(function (root, factory) {
  // eslint-disable-next-line no-undef
  if (typeof define === "function" && define.amd) {
    // AMD
    // eslint-disable-next-line no-undef
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    // Node/CommonJS
    module.exports = factory();
  } else {
    // Create a fallback if window.crypto is undefined.
    if (typeof root.crypto === "undefined") {
      try {
        root.crypto = {};
      } catch (e) {}
    }

    // Create a fallback crypto.randomUUID() function.
    if (root.crypto && typeof root.crypto.randomUUID !== "function") {
      try {
        root.crypto.randomUUID = uuidPolyfill;
      } catch (e) {}
    }

    // Browser global
    root.Chatbot = factory();
    root.chatbot = factory();
  }
  // eslint-disable-next-line no-restricted-globals
})(typeof self !== "undefined" ? self : this, function () {
  return Chatbot;
});
