import { useState, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, Plus } from 'lucide-react';
import { FlowerStyle } from '../types';

interface ChatInputProps {
  onSendMessage: (message: string, style: FlowerStyle) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<FlowerStyle>('realistic');
  const [showStylePicker, setShowStylePicker] = useState(false);

  const styles: { value: FlowerStyle; label: string; emoji: string }[] = [
    { value: 'realistic', label: 'Realistic', emoji: '📸' },
    { value: 'watercolor', label: 'Watercolor', emoji: '🎨' },
    { value: 'sketch', label: 'Sketch', emoji: '✏️' },
    { value: 'oil-painting', label: 'Oil Painting', emoji: '🖼️' },
    { value: 'digital-art', label: 'Digital Art', emoji: '💻' },
  ];

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim(), selectedStyle);
      setMessage('');
      setShowStylePicker(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 glass-morphism border-t border-white/20 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Style Picker */}
        {showStylePicker && (
          <motion.div
            className="mb-3 flex gap-2 flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {styles.map((style) => (
              <motion.button
                key={style.value}
                onClick={() => setSelectedStyle(style.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedStyle === style.value
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                    : 'bg-white/50 text-gray-700 hover:bg-white/80'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-1">{style.emoji}</span>
                {style.label}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Input Area */}
        <div className="flex items-end gap-2">
          {/* Style Toggle Button */}
          <motion.button
            onClick={() => setShowStylePicker(!showStylePicker)}
            className="flex-shrink-0 w-11 h-11 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Choose style"
          >
            <Plus 
              className={`w-5 h-5 text-gray-700 transition-transform ${
                showStylePicker ? 'rotate-45' : ''
              }`}
            />
          </motion.button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe your dream bouquet... (e.g., red roses with baby's breath)"
              disabled={disabled}
              className="w-full px-4 py-3 pr-12 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none resize-none text-gray-800 placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              rows={1}
              style={{
                minHeight: '44px',
                maxHeight: '120px',
              }}
            />
            
            {/* Character counter */}
            {message.length > 0 && (
              <div className="absolute bottom-2 right-14 text-xs text-gray-400">
                {message.length}/500
              </div>
            )}
          </div>

          {/* Voice Input (placeholder for future) */}
          <motion.button
            className="flex-shrink-0 w-11 h-11 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Voice input (coming soon)"
          >
            <Mic className="w-5 h-5 text-gray-700" />
          </motion.button>

          {/* Send Button */}
          <motion.button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all ${
              message.trim() && !disabled
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
            whileHover={message.trim() && !disabled ? { scale: 1.05 } : {}}
            whileTap={message.trim() && !disabled ? { scale: 0.95 } : {}}
          >
            <Send className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Current Style Indicator */}
        <div className="mt-2 text-xs text-gray-500 text-center">
          Style: <span className="font-medium text-purple-600">
            {styles.find(s => s.value === selectedStyle)?.emoji}{' '}
            {styles.find(s => s.value === selectedStyle)?.label}
          </span>
        </div>
      </div>
    </div>
  );
}
