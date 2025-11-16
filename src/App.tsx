import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import ChatInput from './components/ChatInput';
import { ChatMessage, FlowerStyle } from './types';
import { flowerApi } from './services/api';

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [conversationId] = useState(() => `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);

  const handleSendMessage = useCallback(async (content: string, style: FlowerStyle) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    // Add loading message
    const loadingMessage: ChatMessage = {
      id: `msg-${Date.now()}-loading`,
      role: 'assistant',
      content: 'Creating your beautiful flower design...',
      timestamp: new Date(),
      loading: true,
    };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setIsGenerating(true);

    try {
      // Call the API
      const response = await flowerApi.generateDesign({
        prompt: content,
        style,
        conversationId,
        userId: 'user-demo',
      });

      console.log('=== RAW API RESPONSE ===');
      console.log('Response keys:', Object.keys(response));
      console.log('Full response:', response);
      console.log('======================');

      // Extract data from nested result object
      const result = response.result || response;

      // Remove loading message and add the actual response
      setMessages(prev => {
        const withoutLoading = prev.filter(msg => msg.id !== loadingMessage.id);
        
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: 'assistant',
          content: result.agentResponse || 
            `Here's your ${style} flower design!${result.refinedPrompt ? ' ' + result.refinedPrompt : ''}`,
          timestamp: new Date(result.generatedAt || new Date().toISOString()),
          imageUrl: result.imageUrl,
          imageData: result.imageData,
        };

        return [...withoutLoading, assistantMessage];
      });
    } catch (error) {
      // Remove loading message and show error
      setMessages(prev => {
        const withoutLoading = prev.filter(msg => msg.id !== loadingMessage.id);
        
        const errorMessage: ChatMessage = {
          id: `msg-${Date.now()}-error`,
          role: 'assistant',
          content: error instanceof Error 
            ? `Sorry, I encountered an error: ${error.message}`
            : 'Sorry, something went wrong. Please try again.',
          timestamp: new Date(),
        };

        return [...withoutLoading, errorMessage];
      });
    } finally {
      setIsGenerating(false);
    }
  }, [conversationId]);

  const handleReset = () => {
    setMessages([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <motion.div
          className="absolute top-0 -right-4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <motion.div
          className="absolute -bottom-8 left-20 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-30"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </div>

      <Header onReset={messages.length > 0 ? handleReset : undefined} />
      
      <ChatContainer messages={messages} />
      
      <ChatInput 
        onSendMessage={handleSendMessage}
        disabled={isGenerating}
      />
    </div>
  );
}

export default App;
