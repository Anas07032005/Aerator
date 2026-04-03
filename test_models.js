import dotenv from 'dotenv';
import axios from 'axios';
dotenv.config();
const apiKey = process.env.VITE_GEMINI_API_KEY;

async function testList() {
    try {
        const res = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const fs = await import('fs');
        fs.writeFileSync('models.json', JSON.stringify(res.data.models.map(m => m.name), null, 2));
        console.log("Done");
    } catch (e) {
        console.error(e.message, e.response?.data);
    }
}
testList();
