import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ChatAvatarProps {
  role: 'user' | 'assistant';
}

export default function ChatAvatar({ role }: ChatAvatarProps) {
  return (
    <Avatar className={cn('size-8', role === 'user' ? '' : 'bg-primary text-primary-foreground')}>
      <AvatarFallback>
        {role === 'user' ? <User className="size-5" /> : <Bot className="size-5" />}
      </AvatarFallback>
    </Avatar>
  );
}
