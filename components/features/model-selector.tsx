'use client';

import { useState, useEffect } from 'react';
import { Check, ChevronDown, Cpu, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useAI } from '@/components/providers/ai-provider';
import { AIModel } from '@/types/ai';

const mockModels: AIModel[] = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'openai',
    description: 'Most capable model for complex tasks',
    maxTokens: 8192,
    supportedFeatures: ['chat', 'completion', 'reasoning']
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'openai',
    description: 'Fast and efficient for most tasks',
    maxTokens: 4096,
    supportedFeatures: ['chat', 'completion']
  },
  {
    id: 'claude-3',
    name: 'Claude 3 Sonnet',
    provider: 'anthropic',
    description: 'Balanced model for analysis and creativity',
    maxTokens: 4096,
    supportedFeatures: ['chat', 'analysis', 'reasoning']
  },
  {
    id: 'claude-instant',
    name: 'Claude Instant',
    provider: 'anthropic',
    description: 'Fast responses for quick interactions',
    maxTokens: 2048,
    supportedFeatures: ['chat', 'completion']
  }
];

export function ModelSelector() {
  const [open, setOpen] = useState(false);
  const { state, dispatch } = useAI();

  useEffect(() => {
    // Set default model
    if (!state.selectedModel && mockModels.length > 0) {
      dispatch({ type: 'SET_MODEL', payload: mockModels[0] });
    }
  }, [state.selectedModel, dispatch]);

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'openai': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'anthropic': return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300';
      case 'huggingface': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'google': return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'microsoft': return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Cpu className="h-4 w-4 text-muted-foreground" />
        <h3 className="font-medium text-sm">AI Model</h3>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between h-auto p-3"
          >
            {state.selectedModel ? (
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{state.selectedModel.name}</span>
                  <Badge 
                    variant="secondary" 
                    className={cn("text-xs", getProviderColor(state.selectedModel.provider))}
                  >
                    {state.selectedModel.provider}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground">
                  {state.selectedModel.description}
                </span>
              </div>
            ) : (
              "Select a model..."
            )}
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-80 p-0" align="start">
          <Command>
            <CommandList>
              <CommandEmpty>No models found.</CommandEmpty>
              <CommandGroup heading="Available Models">
                {mockModels.map((model) => (
                  <CommandItem
                    key={model.id}
                    value={model.id}
                    onSelect={() => {
                      dispatch({ type: 'SET_MODEL', payload: model });
                      setOpen(false);
                    }}
                    className="flex flex-col items-start gap-2 p-4"
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{model.name}</span>
                        <Badge 
                          variant="secondary"
                          className={cn("text-xs", getProviderColor(model.provider))}
                        >
                          {model.provider}
                        </Badge>
                      </div>
                      <Check
                        className={cn(
                          "h-4 w-4",
                          state.selectedModel?.id === model.id ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {model.description}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Zap className="h-3 w-3" />
                      Max tokens: {model.maxTokens.toLocaleString()}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}