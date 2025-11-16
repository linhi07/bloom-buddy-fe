export interface FlowerDesignRequest {
  prompt: string;
  style?: 'realistic' | 'watercolor' | 'sketch' | 'oil-painting' | 'digital-art';
  conversationId?: string;
  userId?: string;
}

export interface FlowerDesignResponse {
  success: boolean;
  runId?: string;
  status?: string;
  result?: {
    originalPrompt: string;
    refinedPrompt: string;
    imageUrl?: string;
    imageData?: string;
    generatedAt: string;
    model?: string;
    metadata?: {
      width: number;
      height: number;
    };
  };
  // Fallback for direct properties
  originalPrompt?: string;
  refinedPrompt?: string;
  imageUrl?: string;
  imageData?: string;
  conversationId?: string;
  generatedAt?: string;
  agentResponse?: string;
  error?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUrl?: string;
  imageData?: string;
  loading?: boolean;
}

export type FlowerStyle = 'realistic' | 'watercolor' | 'sketch' | 'oil-painting' | 'digital-art';
