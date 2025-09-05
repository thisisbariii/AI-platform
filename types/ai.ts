export interface AIModel {
  id: string;
  name: string;
  provider: 'openai' | 'anthropic' | 'huggingface' | 'google' | 'microsoft';
  description: string;
  maxTokens: number;
  supportedFeatures: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  metadata?: {
    model?: string;
    tokens?: number;
    processingTime?: number;
  };
}

export interface AIParameters {
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
}

export interface PromptTemplate {
  id: string;
  name: string;
  content: string;
  description?: string;
  category: string;
  tags: string[];
  createdAt: number;
}