import React, { useState, useRef, useEffect } from 'react';
import { Chat } from '@google/genai';
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, DonationItem } from '../types';

interface ChatBotProps {
  donationTrigger: DonationItem | null;
  onDonationHandled: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ donationTrigger, onDonationHandled }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Chào! Tôi là AI trợ lý của Hungpt38. Bạn có muốn hỏi gì về kinh nghiệm code hay chỉ muốn mời tôi một ly cafe?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat
  useEffect(() => {
    chatSession.current = createChatSession();
  }, []);

  // Handle Donation Trigger
  useEffect(() => {
    if (donationTrigger && chatSession.current) {
      setIsOpen(true);
      const handleDonation = async () => {
        const userMsg: ChatMessage = {
          id: Date.now().toString(),
          role: 'user',
          text: `[System]: User donated a ${donationTrigger.name}! ${donationTrigger.message}`,
          timestamp: new Date()
        };
        // Don't show system message to user, just trigger AI response
        setIsTyping(true);
        const responseText = await sendMessageToGemini(chatSession.current!, userMsg.text);
        
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: responseText,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
        onDonationHandled();
      };
      handleDonation();
    }
  }, [donationTrigger, onDonationHandled]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession.current) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = await sendMessageToGemini(chatSession.current, userMsg.text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  };

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={`bg-secondary border border-white/10 rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col transition-all duration-300 origin-bottom-right overflow-hidden ${
          isOpen ? 'opacity-100 scale-100 mb-4 h-[500px]' : 'opacity-0 scale-0 h-0 mb-0'
        }`}
      >
        {/* Header */}
        <div className="bg-primary p-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <h3 className="font-bold text-white">Hungpt38 AI</h3>
          </div>
          <button onClick={toggleChat} className="text-gray-400 hover:text-white">✕</button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-accent text-primary font-medium rounded-tr-none' 
                    : 'bg-white/10 text-gray-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="bg-white/10 rounded-2xl rounded-tl-none px-4 py-2 flex gap-1 items-center">
                 <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                 <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                 <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-primary/50 border-t border-white/5">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me about code..."
              className="flex-1 bg-secondary rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-accent border border-white/10"
            />
            <button 
              onClick={handleSend}
              className="bg-accent text-primary rounded-lg p-2 hover:bg-white transition-colors"
            >
              <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={toggleChat}
        className={`${isOpen ? 'bg-secondary text-white' : 'bg-accent text-primary'} p-4 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:scale-110 transition-all duration-300 group flex items-center gap-2`}
      >
        {!isOpen && <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold pr-0 group-hover:pr-2">Chat with AI</span>}
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           {isOpen ? (
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
           ) : (
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
           )}
        </svg>
      </button>
    </div>
  );
};

export default ChatBot;