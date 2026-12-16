
// ==============================
// MOHIT AI CHAT ASSISTANT
// ==============================

const chatLauncher = document.getElementById("chatLauncher");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const aiWelcome = document.getElementById("aiWelcome");
const newChat = document.getElementById("newChat");

const API_URL = "http://localhost:3000/api/chat";

let conversation = [];

function openAIChat() {
    chatPanel?.classList.add("active");
}

function closeAIChat() {
    chatPanel?.classList.remove("active");
}

chatLauncher?.addEventListener("click", openAIChat);
chatClose?.addEventListener("click", closeAIChat);

function showMessages() {
    if (aiWelcome) aiWelcome.style.display = "none";
    if (chatMessages) chatMessages.style.display = "flex";
}

function addMessage(message, sender) {
    const div = document.createElement("div");

    div.className = `chat-message ${sender}`;
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return div;
}

// ==============================
// NEW CHAT
// ==============================

function resetChat() {
    conversation = [];

    if (chatMessages) {
        chatMessages.innerHTML = "";
        chatMessages.style.display = "none";
    }

    if (aiWelcome) {
        aiWelcome.style.display = "flex";
    }
}

newChat?.addEventListener("click", resetChat);

// ==============================
// SUGGESTED QUESTIONS
// ==============================

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        if (!chatInput) return;

        chatInput.value = button.textContent.trim();
        chatForm.requestSubmit();
    });
});

// ==============================
// SEND MESSAGE TO AI
// ==============================

chatForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    showMessages();

    addMessage(message, "user");

    chatInput.value = "";
    chatInput.disabled = true;

    const loading = addMessage("Thinking...", "bot");

    const updatedConversation = [
        ...conversation,
        { role: "user", content: message }
    ];

    try {
        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                messages: updatedConversation
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        loading.textContent = data.reply || "No answer received.";

        conversation = [
            ...updatedConversation,
            {
                role: "assistant",
                content: data.reply
            }
        ];

    } catch (error) {

        loading.textContent =
            "Unable to connect to Mohit AI. Please check whether the backend server is running.";

        console.error(error);

    } finally {

        chatInput.disabled = false;
        chatInput.focus();

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
