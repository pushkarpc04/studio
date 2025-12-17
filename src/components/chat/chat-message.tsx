import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import ChatAvatar from './chat-avatar';
import { format } from 'date-fns';

interface ChatMessageProps {
  message: Message;
  isThinking?: boolean;
}

export default function ChatMessage({ message, isThinking }: ChatMessageProps) {
  const isUser = message.role === 'user';

  if (isThinking) {
    return (
       <div className="flex items-start gap-3 p-4">
        <ChatAvatar role="assistant" />
        <div className="flex items-center gap-1 pt-2">
            <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-0"></span>
            <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-150"></span>
            <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-300"></span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex items-start gap-3 p-4', isUser ? 'justify-end' : '')}>
      {!isUser && <ChatAvatar role="assistant" />}
      <div
        className={cn(
          'max-w-md rounded-lg p-3 whitespace-pre-wrap',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted'
        )}
      >
        <p className="text-sm">{message.content}</p>
        <time className={cn("text-xs opacity-60 block mt-1", isUser ? "text-right" : "text-left")}>
            {format(message.createdAt, 'HH:mm')}
        </time>
      </div>
       {isUser && <ChatAvatar role="user" />}
    </div>
  );
}
