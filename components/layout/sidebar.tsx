'use client';

import { useState } from 'react';
import { ChevronLeft, Plus, MessageSquare, Settings, BookOpen, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useAI } from '@/components/providers/ai-provider';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { dispatch } = useAI();
  const [conversations, setConversations] = useState([
    { id: '1', title: 'Welcome to AI Platform', timestamp: Date.now() },
    { id: '2', title: 'Code Review Assistant', timestamp: Date.now() - 3600000 },
    { id: '3', title: 'Creative Writing Helper', timestamp: Date.now() - 7200000 },
  ]);

  const handleNewChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
    const newConv = {
      id: Date.now().toString(),
      title: 'New Conversation',
      timestamp: Date.now(),
    };
    setConversations([newConv, ...conversations]);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-black/50"
          onClick={onToggle}
        />
      )}
      
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-full bg-background border-r border-border transition-all duration-300 flex flex-col",
        isOpen ? "w-80" : "w-16"
      )}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          {isOpen ? (
            <>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold">AI Platform</span>
              </div>
              
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onToggle}
                className="hidden lg:flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="w-full flex justify-center">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onToggle}
                className="hidden lg:flex"
              >
                <ChevronLeft className="h-4 w-4 rotate-180" />
              </Button>
            </div>
          )}
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          {isOpen ? (
            <Button 
              onClick={handleNewChat}
              className="w-full justify-start gap-2"
              variant="default"
            >
              <Plus className="h-4 w-4" />
              <span>New Chat</span>
            </Button>
          ) : (
            <Button 
              onClick={handleNewChat}
              size="icon"
              variant="default"
              className="w-8 h-8 mx-auto"
              title="New Chat"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Conversations - Only show when expanded */}
        {isOpen && (
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Recent Conversations
              </h3>
              {conversations.map((conv) => (
                <Button
                  key={conv.id}
                  variant="ghost"
                  className="w-full justify-start h-auto p-3"
                >
                  <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                  <div className="text-left truncate">
                    <div className="text-sm font-medium truncate">{conv.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(conv.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </ScrollArea>
        )}

        {/* Footer Actions */}
        <div className="p-4 border-t border-border">
          <div className="space-y-2">
            {isOpen ? (
              <>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                >
                  <BookOpen className="h-4 w-4" />
                  <span className="ml-2">Templates</span>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                >
                  <Settings className="h-4 w-4" />
                  <span className="ml-2">Settings</span>
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 mx-auto mb-2"
                  title="Templates"
                >
                  <BookOpen className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 mx-auto"
                  title="Settings"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}