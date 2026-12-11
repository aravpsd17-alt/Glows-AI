
const promptInput = document.getElementById("promptInput");
const sendButton = document.getElementById("sendButton");
const chatMessages = document.getElementById("chatMessages");
const newChatButton = document.getElementById("newChat");

const pages = {
  chat: {
    title: "What can I help you",
    highlight: "create?",
    welcome: "Hey! Welcome to Glows AI. What are we working on today?"
  },
  coding: {
    title: "Let's build something",
    highlight: "amazing.",
    welcome: "Coding mode selected. Your coding assistant interface is ready."
  },
  writing: {
    title: "Let's create something",
    highlight: "great.",
    welcome: "Writing mode selected. Your writing workspace is ready."
  },
  files: {
    title: "Let's explore your",
    highlight: "files.",
    welcome: "File analysis mode selected. File uploads will be added in a later stage."
  },
  research: {
    title: "Discover something",
    highlight: "new.",
    welcome: "Research mode selected. Research tools will be connected in a later stage."
  }
};

function addMessage(message, type) {
  const messageElement = document.createElement("div");
  messageElement.className = type === "user"
    ? "user-message"
    : "assistant-message";

  const textElement = document.createElement("p");
  textElement.textContent = message;

  if (type === "user") {
    messageElement.appendChild(textElement);
  } else {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "✦";

    const content = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = "Glows AI";

    content.appendChild(name);
    content.appendChild(textElement);
    messageElement.appendChild(avatar);
    messageElement.appendChild(content);
  }

  chatMessages.appendChild(messageElement);
}

function sendMessage() {
  const message = promptInput.value.trim();

  if (!message) return;

  addMessage(message, "user");
  promptInput.value = "";

  addMessage(
    "The Glows AI interface is working! The AI model has not been connected yet. That comes in a later stage.",
    "assistant"
  );
}

sendButton.addEventListener("click", sendMessage);

promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;
    const pageInfo = pages[page];

    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    document.querySelector(".welcome h1").innerHTML =
      `${pageInfo.title} <span>${pageInfo.highlight}</span>`;

    chatMessages.innerHTML = "";

    const message = document.createElement("p");
    message.textContent = pageInfo.welcome;

    const wrapper = document.createElement("div");
    wrapper.className = "assistant-message";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "✦";

    const content = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = "Glows AI";

    content.appendChild(name);
    content.appendChild(message);
    wrapper.appendChild(avatar);
    wrapper.appendChild(content);

    chatMessages.appendChild(wrapper);
  });
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt;
    promptInput.focus();
  });
});

newChatButton.addEventListener("click", () => {
  chatMessages.innerHTML = "";
  addMessage(
    "New conversation started! What would you like to work on?",
    "assistant"
  );
  promptInput.value = "";
});
addMessage(
  "The Glows AI interface is working! The AI model has not been connected yet. That comes in a later stage.",
  "assistant"
);
