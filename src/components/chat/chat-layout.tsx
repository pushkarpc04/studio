'use client';

import * as React from 'react';
import type { Message } from '@/lib/types';
import ChatHeader from './chat-header';
import ChatPanel from './chat-panel';
import ChatInput from './chat-input';
import { Card } from '@/components/ui/card';
import { sendMessage, saveChat } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export default function ChatLayout() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();
  
  const initialMessage: Message = {
    id: 'initial',
    role: 'assistant',
    content: 'Hello! How can I help you today?',
    createdAt: new Date(),
  };

  React.useEffect(() => {
    setMessages([initialMessage]);
  }, []);

  const handleSendMessage = (userInput: string) => {
    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userInput,
      createdAt: new Date(),
    };
    
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    startTransition(async () => {
      const result = await sendMessage(updatedMessages);
      if (result.success && result.response) {
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: result.response,
          createdAt: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'An unknown error occurred.',
        });
        // Remove the user message if the API call fails
        setMessages(prev => prev.slice(0, -1));
      }
    });
  };
  
  const handleClearChat = () => {
    setMessages([initialMessage]);
    toast({
      title: "Chat Cleared",
      description: "Your conversation has been reset.",
    })
  };
  
  const handleSaveChat = async () => {
    const result = await saveChat(messages);
    if (result.success) {
      toast({
        title: "Chat Saved",
        description: `Your conversation has been saved to ${result.path}`,
      });
    } else {
       toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
    }
  };

  return (
    <Card className="w-full max-w-3xl h-[90dvh] flex flex-col shadow-2xl">
      <ChatHeader clearChat={handleClearChat} saveChat={handleSaveChat}/>
      <ChatPanel messages={messages} isPending={isPending} />
      <ChatInput isPending={isPending} onSendMessage={handleSendMessage} />
    </Card>
  );
}
