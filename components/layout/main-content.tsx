'use client';

import { useState } from 'react';
import { ModelSelector } from '@/components/features/model-selector';
import { ParametersPanel } from '@/components/features/parameters-panel';
import { PromptEditor } from '@/components/features/prompt-editor';
import { ChatArea } from '@/components/features/chat-area';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function MainContent() {
  const [showParameters, setShowParameters] = useState(false);

  return (
    <main className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-4rem)] overflow-hidden">
      {/* Left Panel - Controls */}
      <div className="w-full lg:w-96 flex flex-col border-r border-border bg-muted/20">
        {/* Model Selector */}
        <div className="p-6 border-b border-border">
          <ModelSelector />
        </div>

        {/* Parameters Panel */}
        <div className="flex-1 overflow-hidden">
          <ParametersPanel 
            isExpanded={showParameters}
            onToggle={() => setShowParameters(!showParameters)}
          />
        </div>

        {/* Prompt Editor */}
        <div className="h-48 border-t border-border">
          <PromptEditor />
        </div>
      </div>

      {/* Right Panel - Chat */}
      <div className="flex-1 flex flex-col">
        <ChatArea />
      </div>
    </main>
  );
}