const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('static'));
app.use(express.json());

// Chatbot responses
const responses = {
    greetings: [
        "Hello! How can I help you today?",
        "Hi there! What's on your mind?",
        "Hey! Nice to meet you!",
        "Greetings! How are you doing?"
    ],
    goodbyes: [
        "Goodbye! Have a great day!",
        "See you later!",
        "Take care!",
        "Until next time!"
    ],
    thanks: [
        "You're welcome!",
        "Happy to help!",
        "No problem at all!",
        "Glad I could assist!"
    ],
    about: [
        "I'm a simple chatbot created to have conversations with you!",
        "I'm here to chat and answer your questions as best I can.",
        "I'm a friendly AI assistant ready to help with various topics."
    ],
    help: [
        "I can chat about various topics! Try asking me about myself, tell me a joke, or just have a conversation.",
        "Feel free to ask me questions, request jokes, or just chat casually!",
        "I'm here to help! You can ask me about anything or just have a friendly chat."
    ],
    jokes: [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? He was outstanding in his field!",
        "Why don't eggs tell jokes? They'd crack each other up!",
        "What do you call a fake noodle? An impasta!"
    ],
    default: [
        "That's interesting! Tell me more.",
        "I see. What else would you like to talk about?",
        "Hmm, that's a good point. What do you think about it?",
        "I understand. Is there anything specific you'd like to know?",
        "That's cool! What else is on your mind?"
    ]
};

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for greetings
    if (lowerMessage.match(/\b(hello|hi|hey|greetings|good morning|good afternoon|good evening)\b/)) {
        return getRandomResponse(responses.greetings);
    }
    
    // Check for goodbyes
    if (lowerMessage.match(/\b(bye|goodbye|see you|farewell|take care)\b/)) {
        return getRandomResponse(responses.goodbyes);
    }
    
    // Check for thanks
    if (lowerMessage.match(/\b(thank|thanks|thx|appreciate)\b/)) {
        return getRandomResponse(responses.thanks);
    }
    
    // Check for questions about the bot
    if (lowerMessage.match(/\b(who are you|what are you|about you|your name)\b/)) {
        return getRandomResponse(responses.about);
    }
    
    // Check for help requests
    if (lowerMessage.match(/\b(help|assist|support|what can you do)\b/)) {
        return getRandomResponse(responses.help);
    }
    
    // Check for joke requests
    if (lowerMessage.match(/\b(joke|funny|laugh|humor)\b/)) {
        return getRandomResponse(responses.jokes);
    }
    
    // Default response
    return getRandomResponse(responses.default);
}

function getRandomResponse(responseArray) {
    return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'templates', 'index.html'));
});

app.post('/chat', (req, res) => {
    const userMessage = req.body.message;
    const botResponse = getBotResponse(userMessage);
    
    res.json({ response: botResponse });
});

app.listen(PORT, () => {
    console.log(`Chatbot server running at http://localhost:${PORT}`);
});