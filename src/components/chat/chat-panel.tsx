'use client';

import * as React from 'react';
import type { Message } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import ChatMessage from './chat-message';

interface ChatPanelProps {
  messages: Message[];
  isPending: boolean;
}

export default function ChatPanel({ messages, isPending }: ChatPanelProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  return (
    <ScrollArea className="flex-1" ref={scrollAreaRef}>
      <div className="p-4 space-y-2">
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id + '-' + index} message={msg} />
        ))}
        {isPending && <ChatMessage message={{id: 'thinking', role: 'assistant', content: '', createdAt: new Date()}} isThinking />}
      </div>
    </ScrollArea>
  );
}
