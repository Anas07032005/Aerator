import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const apiKey = process.env.VITE_GEMINI_API_KEY;

async function testThingspeak() {
    console.log("Testing ThingSpeak...");
    const API_URL = 'https://api.thingspeak.com/channels/3293952/feeds.json?api_key=QW6TJTO31YDH7H7S&results=2';
    try {
        const response = await axios.get(API_URL);
        console.log("ThingSpeak Success. Feeds length:", response.data.feeds.length);
    } catch (e) {
        console.error("ThingSpeak Error:", e.message);
    }
}

async function testGemini() {
    console.log("Testing Gemini API...");
    try {
        const prompt = "Please reply with just the word: Connected";
        const res = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            { contents: [{ parts: [{ text: prompt }] }] },
            { headers: { 'Content-Type': 'application/json' } }
        );
        if (res.data.candidates && res.data.candidates.length > 0) {
            console.log("Gemini Response:", res.data.candidates[0].content.parts[0].text.trim());
        } else {
            console.log("Gemini no candidates.");
        }
    } catch (err) {
        console.error("Gemini Error:", err.response?.data || err.message);
    }
}

async function runTests() {
    await testThingspeak();
    await testGemini();
}

runTests();
