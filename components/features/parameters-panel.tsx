'use client';

import { ChevronDown, ChevronUp, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { useAI } from '@/components/providers/ai-provider';

interface ParametersPanelProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export function ParametersPanel({ isExpanded, onToggle }: ParametersPanelProps) {
  const { state, dispatch } = useAI();

  const handleParameterChange = (key: string, value: number) => {
    dispatch({
      type: 'SET_PARAMETERS',
      payload: { [key]: value }
    });
  };

  return (
    <Collapsible open={isExpanded} onOpenChange={onToggle} className="h-full flex flex-col">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-between h-12 px-6 rounded-none border-b border-border hover:bg-muted/50"
        >
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4" />
            <span className="font-medium">Parameters</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Temperature */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="temperature" className="text-sm font-medium">
                  Temperature
                </Label>
                <Input
                  id="temperature"
                  type="number"
                  min="0"
                  max="2"
                  step="0.1"
                  value={state.parameters.temperature}
                  onChange={(e) => handleParameterChange('temperature', parseFloat(e.target.value))}
                  className="w-16 h-7 text-xs"
                />
              </div>
              <Slider
                value={[state.parameters.temperature]}
                onValueChange={([value]) => handleParameterChange('temperature', value)}
                max={2}
                min={0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Higher values make output more random
              </p>
            </div>

            {/* Max Tokens */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="maxTokens" className="text-sm font-medium">
                  Max Tokens
                </Label>
                <Input
                  id="maxTokens"
                  type="number"
                  min="1"
                  max={state.selectedModel?.maxTokens || 4096}
                  value={state.parameters.maxTokens}
                  onChange={(e) => handleParameterChange('maxTokens', parseInt(e.target.value))}
                  className="w-20 h-7 text-xs"
                />
              </div>
              <Slider
                value={[state.parameters.maxTokens]}
                onValueChange={([value]) => handleParameterChange('maxTokens', value)}
                max={state.selectedModel?.maxTokens || 4096}
                min={1}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Maximum length of the response
              </p>
            </div>

            {/* Top P */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="topP" className="text-sm font-medium">
                  Top P
                </Label>
                <Input
                  id="topP"
                  type="number"
                  min="0"
                  max="1"
                  step="0.1"
                  value={state.parameters.topP}
                  onChange={(e) => handleParameterChange('topP', parseFloat(e.target.value))}
                  className="w-16 h-7 text-xs"
                />
              </div>
              <Slider
                value={[state.parameters.topP]}
                onValueChange={([value]) => handleParameterChange('topP', value)}
                max={1}
                min={0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Controls diversity via nucleus sampling
              </p>
            </div>

            {/* Frequency Penalty */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="frequencyPenalty" className="text-sm font-medium">
                  Frequency Penalty
                </Label>
                <Input
                  id="frequencyPenalty"
                  type="number"
                  min="0"
                  max="2"
                  step="0.1"
                  value={state.parameters.frequencyPenalty}
                  onChange={(e) => handleParameterChange('frequencyPenalty', parseFloat(e.target.value))}
                  className="w-16 h-7 text-xs"
                />
              </div>
              <Slider
                value={[state.parameters.frequencyPenalty]}
                onValueChange={([value]) => handleParameterChange('frequencyPenalty', value)}
                max={2}
                min={0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Reduces repetition of frequent tokens
              </p>
            </div>

            {/* Presence Penalty */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="presencePenalty" className="text-sm font-medium">
                  Presence Penalty
                </Label>
                <Input
                  id="presencePenalty"
                  type="number"
                  min="0"
                  max="2"
                  step="0.1"
                  value={state.parameters.presencePenalty}
                  onChange={(e) => handleParameterChange('presencePenalty', parseFloat(e.target.value))}
                  className="w-16 h-7 text-xs"
                />
              </div>
              <Slider
                value={[state.parameters.presencePenalty]}
                onValueChange={([value]) => handleParameterChange('presencePenalty', value)}
                max={2}
                min={0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Encourages talking about new topics
              </p>
            </div>
          </div>
        </ScrollArea>
      </CollapsibleContent>
    </Collapsible>
  );
}