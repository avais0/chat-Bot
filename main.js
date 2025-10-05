// Get form, input, and chat window
var chatForm = document.getElementById("chat-form");
var chatInput = document.getElementById("chat-input");
var chatWindow = document.getElementById("chat-window");

// Handle form submit
chatForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var userMessage = chatInput.value.trim();
  if (userMessage === "") return;

  // Show user's message
  addMessage("You", userMessage, "user");

  // Clear input
  chatInput.value = "";

  // Bot reply after short delay
  setTimeout(function () {
    var botReply = getWeatherReply(userMessage);
    addMessage("Bot", botReply, "bot");
    chatWindow.scrollTop = chatWindow.scrollHeight; // Scroll down
  }, 800);
});

// Function to display message
function addMessage(sender, message, type) {
  var messageDiv = document.createElement("div");
  messageDiv.classList.add("chat-message", type);
  messageDiv.innerHTML = "<strong>" + sender + ":</strong> " + message;
  chatWindow.appendChild(messageDiv);
}

// Weather replies
function getWeatherReply(message) {
  var msg = message.toLowerCase();
  var reply = "";

  // Greetings
  if (msg.includes("hello") || msg.includes("hi")) {
    reply =
      "Hello! 👋 I am your Weather Bot. Ask me about the weather in a Pakistani city.";
  }
  // Weather general
  else if (msg.includes("weather") || msg.includes("temperature")) {
    reply =
      "Sure! Please tell me which Pakistani city you want the weather for 🌦️";
  
  // Cities
   }  else if (msg.includes("lahore")) {
    reply = "Lahore is 30°C with light clouds ☁️";
    } else if (msg.includes("Karachi")) {
    reply = "Karachi is 32°C and sunny ☀️";
  } else if (msg.includes("islamabad")) {
    reply = "Islamabad is 28°C and partly cloudy 🌤️";
  } else if (msg.includes("peshawar")) {
    reply = "Peshawar is 31°C and sunny ☀️";
  } else if (msg.includes("quetta")) {
    reply = "Quetta is 22°C and cool 🌥️";
  } else if (msg.includes("multan")) {
    reply = "Multan is 34°C, hot and sunny 🔥";
  }
  // Thank you
  else if (msg.includes("thank")) {
    reply = "You're welcome! 😊";
  }
  // Default
  else {
    reply =
      "I can tell you about weather 🌤️. Try asking about Karachi, Lahore, Islamabad, Peshawar, Quetta, or Multan.";
  }

  return reply;
}
