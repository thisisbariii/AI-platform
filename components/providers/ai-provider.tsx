'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AIModel, Message, PromptTemplate, AIParameters } from '@/types/ai';

interface AIState {
  selectedModel: AIModel | null;
  messages: Message[];
  parameters: AIParameters;
  templates: PromptTemplate[];
  isLoading: boolean;
  error: string | null;
}

type AIAction =
  | { type: 'SET_MODEL'; payload: AIModel }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_PARAMETERS'; payload: Partial<AIParameters> }
  | { type: 'ADD_TEMPLATE'; payload: PromptTemplate }
  | { type: 'LOAD_TEMPLATE'; payload: PromptTemplate }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_CHAT' };

const initialState: AIState = {
  selectedModel: null,
  messages: [],
  parameters: {
    temperature: 0.7,
    maxTokens: 1000,
    topP: 1,
    frequencyPenalty: 0,
    presencePenalty: 0,
  },
  templates: [],
  isLoading: false,
  error: null,
};

function aiReducer(state: AIState, action: AIAction): AIState {
  switch (action.type) {
    case 'SET_MODEL':
      return { ...state, selectedModel: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_PARAMETERS':
      return { ...state, parameters: { ...state.parameters, ...action.payload } };
    case 'ADD_TEMPLATE':
      return { ...state, templates: [...state.templates, action.payload] };
    case 'LOAD_TEMPLATE':
      return { ...state, messages: [{ ...action.payload, role: 'user', timestamp: Date.now() }] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'CLEAR_CHAT':
      return { ...state, messages: [] };
    default:
      return state;
  }
}

const AIContext = createContext<{
  state: AIState;
  dispatch: React.Dispatch<AIAction>;
} | null>(null);

export function AIProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(aiReducer, initialState);

  return (
    <AIContext.Provider value={{ state, dispatch }}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
}