'use client';

import { useState } from 'react';
import { Send, Save, FolderOpen, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAI } from '@/components/providers/ai-provider';
import { cn } from '@/lib/utils';
import { mockAIResponse } from '@/lib/mock-api';

export function PromptEditor() {
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { state, dispatch } = useAI();

  const handleSend = async () => {
    if (!prompt.trim() || !state.selectedModel) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: prompt.trim(),
      timestamp: Date.now(),
    };

    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_LOADING', payload: true });
    setPrompt('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      const response = await mockAIResponse(prompt, state.selectedModel, state.parameters);
      
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: response.content,
        timestamp: Date.now(),
        metadata: {
          model: state.selectedModel.name,
          tokens: response.tokens,
          processingTime: response.processingTime,
        },
      };

      dispatch({ type: 'ADD_MESSAGE', payload: assistantMessage });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate response' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col p-4 bg-background">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Wand2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Prompt</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <FolderOpen className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Save className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className={cn(
        "flex-1 flex flex-col rounded-lg border transition-all duration-200",
        isFocused ? "border-ring ring-2 ring-ring/20" : "border-border"
      )}>
        <Textarea
          placeholder="Enter your prompt here... (Ctrl/Cmd + Enter to send)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          className="flex-1 resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-lg min-h-[80px]"
        />
        
        <div className="p-3 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {prompt.length} characters
          </span>
          <Button
            onClick={handleSend}
            disabled={!prompt.trim() || !state.selectedModel || state.isLoading}
            size="sm"
            className="gap-2"
          >
            <Send className="h-3 w-3" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}