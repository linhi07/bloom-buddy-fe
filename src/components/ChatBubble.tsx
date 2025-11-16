import { motion } from 'framer-motion';
import { ChatMessage } from '../types';
import { User, Bot, Loader2 } from 'lucide-react';
import { flowerApi } from '../services/api';

interface ChatBubbleProps {
  message: ChatMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const imageUrl = flowerApi.getImageUrl(message.imageUrl, message.imageData);

  // Debug logging
  if (!isUser && (message.imageUrl || message.imageData)) {
    console.log('ChatBubble - imageUrl:', message.imageUrl);
    console.log('ChatBubble - imageData:', message.imageData?.substring(0, 100) + '...');
    console.log('ChatBubble - processed imageUrl:', imageUrl?.substring(0, 100) + '...');
  }

  return (
    <motion.div
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-6`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 ${isUser ? 'ml-2' : 'mr-2'}`}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
          isUser 
            ? 'bg-gradient-to-br from-blue-500 to-cyan-500' 
            : 'bg-gradient-to-br from-pink-500 to-purple-600'
        }`}>
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : (
            <Bot className="w-5 h-5 text-white" />
          )}
        </div>
      </div>

      {/* Message Content */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[75%]`}>
        <div className={`chat-bubble ${
          isUser 
            ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white' 
            : 'glass-morphism text-gray-800'
        }`}>
          {message.loading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Creating your flower design...</span>
            </div>
          ) : (
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          )}
        </div>

        {/* Generated Image */}
        {imageUrl && !message.loading && (
          <motion.div
            className="mt-3 rounded-2xl overflow-hidden shadow-2xl flower-shadow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <img
              src={imageUrl}
              alt="Generated flower design"
              className="max-w-full h-auto max-h-96 object-cover"
              loading="lazy"
            />
          </motion.div>
        )}

        {/* Timestamp */}
        <span className="text-xs text-gray-500 mt-1 px-2">
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </span>
      </div>
    </motion.div>
  );
}
