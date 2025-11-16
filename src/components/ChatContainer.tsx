import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../types';
import ChatBubble from './ChatBubble';

interface ChatContainerProps {
  messages: ChatMessage[];
}

export default function ChatContainer({ messages }: ChatContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8"
      style={{ scrollBehavior: 'smooth' }}
    >
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="popLayout">
          {messages.length === 0 ? (
            <motion.div
              key="empty-state"
              className="flex flex-col items-center justify-center h-full text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-24 h-24 mb-6"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-400 via-rose-400 to-purple-500 opacity-20 blur-2xl absolute" />
                <svg className="w-full h-full relative z-10" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="5" fill="#ec4899" />
                  <circle cx="30" cy="40" r="8" fill="#f43f5e" opacity="0.8" />
                  <circle cx="70" cy="40" r="8" fill="#d946ef" opacity="0.8" />
                  <circle cx="40" cy="65" r="6" fill="#f472b6" opacity="0.7" />
                  <circle cx="60" cy="65" r="6" fill="#c026d3" opacity="0.7" />
                  <path d="M 50 50 Q 30 70 40 80" stroke="#10b981" strokeWidth="3" fill="none" />
                  <path d="M 50 50 Q 70 70 60 80" stroke="#10b981" strokeWidth="3" fill="none" />
                </svg>
              </motion.div>

              <h2 className="text-2xl sm:text-3xl font-bold gradient-text mb-3">
                Welcome to Flower Design AI
              </h2>
              <p className="text-gray-600 max-w-md mb-6">
                Describe your dream bouquet and I'll create beautiful flower arrangements for you!
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                {[
                  '🌹 A romantic bouquet with red roses',
                  '🌸 Pastel spring flowers arrangement',
                  '🌻 Sunflowers with purple accents',
                  '🌷 Pink tulips and white lilies',
                ].map((example, index) => (
                  <motion.div
                    key={index}
                    className="glass-morphism p-3 rounded-xl text-sm text-gray-700"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {example}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
