import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { fetchAeratorData, fetchHistoricalData } from '../services/thingspeakService';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Bot, User, Send, Loader2 } from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello! I am your Smart Aerator Assistant. I can answer questions about the project, suggest optimizations, or fetch our live ThingSpeak sensor data (DO and Temperature).' }
  ]);
  const [input, setInput] = useState('');
  const [sensorContext, setSensorContext] = useState(null);
  const [historicalContext, setHistoricalContext] = useState(null);
  const [loadingContext, setLoadingContext] = useState(true);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    // Fetch live data once when chatbot opens to use as context
    const initData = async () => {
      const response = await fetchAeratorData();
      if (response.success && response.data.length > 0) {
        setSensorContext(response.data[response.data.length - 1]);
      }
      setLoadingContext(false);
    };
    initData();
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadHistoricalData = async () => {
    setLoadingContext(true);
    const response = await fetchHistoricalData(3); // Last 3 days
    if (response.success) {
      setHistoricalContext(response.data);
      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: 'I have successfully loaded 3 days of historical data. You can now ask me to analyze broader trends or suggest scheduling.' }]);
    } else {
      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: 'Failed to load historical data. Ensure the ThingSpeak API is responding.' }]);
    }
    setLoadingContext(false);
  };

  const generateAIResponsePrompt = (query) => {
    let contextStr = 'You are the Smart Aerator System AI Support Bot. The project measures Dissolved Oxygen (DO) and Temperature in water. A DO below 5 mg/L triggers the motor to turn ON. Motor is 250W. Energy is ₹7/kWh.\n';
    
    if (sensorContext) {
      contextStr += `CURRENT LIVE SENSOR STATUS: DO=${sensorContext.do.toFixed(2)} mg/L, Temp=${sensorContext.temp.toFixed(2)}°C. `;
      if (sensorContext.do < 5) contextStr += 'WARNING: DO is LOW. System motor should be currently ON.\n';
      else contextStr += 'STATUS: Safe. Motor should be OFF.\n';
    }
    
    if (historicalContext) {
      const avgDo = (historicalContext.reduce((sum, d) => sum + d.do, 0) / historicalContext.length).toFixed(2);
      contextStr += `HISTORICAL CONTEXT AVAILABLE (${historicalContext.length} readings). Average DO over past 3 days: ${avgDo} mg/L.\n`;
      contextStr += `Use this data to give actionable advice if the user asks.\n`;
    }

    contextStr += `User Question: "${query}"\nProvide a concise, helpful, and natural response directly answering the user. If they ask for historical patterns and history is null, tell them to use the Load History toggle.`;
    return contextStr;
  };

  const getGeminiResponse = async (query) => {
  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    return "API Key not found. Ensure it starts with VITE_ in .env and restart your server.";
  }

  try {
    const prompt = generateAIResponsePrompt(query);
    
    // FIXED: Corrected the full URL and used ${apiKey} inside backticks
    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      { contents: [{ parts: [{ text: prompt }] }] },
      { headers: { 'Content-Type': 'application/json' } }
    );

    // FIXED: Corrected the path to extract the text from the response object
    if (res.data.candidates && res.data.candidates.length > 0) {
      return res.data.candidates[0].content.parts[0].text;
    }
    
    return "The AI couldn't generate a response. Please try again.";
  } catch (err) {
    console.error("Gemini API Error Detail:", err.response?.data || err.message);
    
    if (err.response?.status === 403) {
      return "Access denied (403). Ensure the Generative Language API is enabled in Google AI Studio.";
    }
    return "I encountered an error connecting to the AI. Check your console (F12) for details.";
  }
};


  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isBotThinking) return;

    // Detect if they manually asked for history
    const isHistoryRequest = input.toLowerCase().includes("history") || input.toLowerCase().includes("full data");
    
    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsBotThinking(true);

    if (isHistoryRequest && !historicalContext) {
       await loadHistoricalData();
    }

    const replyText = await getGeminiResponse(userMessage.text);
    setMessages(prev => [...prev, { id: Date.now()+1, sender: 'bot', text: replyText }]);
    setIsBotThinking(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-dark)' }}>Support Chatbot</h1>
          <p style={{ color: 'var(--text-light)' }}>Powered by Gemini AI. Ask anything about defaults, history, or actionable insights.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {!historicalContext && !loadingContext && (
             <Button variant="secondary" onClick={loadHistoricalData} style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
               Load History
             </Button>
          )}
          {loadingContext && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.875rem' }}>
              <Loader2 size={16} className="animate-spin" /> Syncing Sensors...
            </div>
          )}
        </div>
      </div>

      <Card style={{ flex: 1, display: 'flex', flexDirection: 'column' }} bodyStyle={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        {/* Messages Window */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#FAFAFC' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', gap: '1rem', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
              
              {msg.sender === 'bot' && (
                <div style={{ minWidth: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                  <Bot size={20} />
                </div>
              )}

              <div style={{
                padding: '1rem 1.25rem',
                borderRadius: '1.25rem',
                backgroundColor: msg.sender === 'user' ? 'var(--primary)' : '#FFF',
                color: msg.sender === 'user' ? '#FFF' : 'var(--text-dark)',
                boxShadow: msg.sender === 'user' ? 'var(--shadow-md)' : '0 2px 5px rgba(0,0,0,0.05)',
                borderBottomRightRadius: msg.sender === 'user' ? '0.25rem' : '1.25rem',
                borderBottomLeftRadius: msg.sender === 'bot' ? '0.25rem' : '1.25rem',
                lineHeight: '1.5'
              }}>
                {msg.text}
              </div>

            </div>
          ))}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', borderTop: '1px solid #EAEAEA', backgroundColor: '#FFF' }}>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about live data, historical advice, or project specs..."
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              borderRadius: '2rem',
              border: '1px solid #EAEAEA',
              backgroundColor: 'var(--bg-input)',
              fontSize: '1rem',
              outline: 'none',
              marginRight: '0.5rem'
            }}
            disabled={isBotThinking}
          />
          <Button variant="primary" type="submit" disabled={!input.trim() || isBotThinking} style={{ borderRadius: '2rem', width: '48px', padding: 0 }}>
            {isBotThinking ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </Button>
        </form>

      </Card>
      
      <style>{`
        input:focus {
          border-color: var(--primary) !important;
        }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default Chatbot;
