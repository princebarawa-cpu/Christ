import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, User, Bot, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getStylistResponse } from '../services/gemini';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AIStylist = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getStylistResponse(input, messages);
    const modelMessage: Message = { role: 'model', parts: [{ text: response }] };
    
    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[90vw] sm:w-[400px] h-[500px] bg-brand-white border border-brand-black/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-brand-black text-brand-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-brand-silver" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold italic">Christ AI Stylist</h3>
                  <p className="text-[10px] opacity-60 uppercase tracking-widest">Personal Concierge</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-brand-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-brand-beige/20">
              {messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
                  <Bot className="w-12 h-12 opacity-10" />
                  <p className="text-sm font-medium italic opacity-40">
                    "Welcome to Christ. I am your personal fashion stylist. How can I help you express your faith through style today?"
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["What should I wear to church?", "Show me modest hoodies", "Help with sizing"].map((suggestion) => (
                      <button 
                        key={suggestion}
                        onClick={() => { setInput(suggestion); }}
                        className="text-[10px] uppercase tracking-widest bg-brand-white border border-brand-black/5 px-3 py-2 rounded-full hover:bg-brand-black hover:text-brand-white transition-all"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", msg.role === 'user' ? "bg-brand-black text-brand-white" : "bg-brand-white border border-brand-black/10")}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-brand-black text-brand-white rounded-tr-none" : "bg-brand-white border border-brand-black/5 rounded-tl-none shadow-sm"
                  )}>
                    <div className="markdown-body">
                      <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-white border border-brand-black/10 flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-brand-white border border-brand-black/5 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-black/20 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-brand-black/20 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-brand-black/20 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-brand-white border-t border-brand-black/5 flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your stylist..."
                className="flex-1 bg-brand-beige/50 border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-brand-black/20 outline-none"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 bg-brand-black text-brand-white rounded-xl disabled:opacity-20 transition-opacity"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-black text-brand-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-silver rounded-full animate-ping" />
        )}
      </button>
    </div>
  );
};
