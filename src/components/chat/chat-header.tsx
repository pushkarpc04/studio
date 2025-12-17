import { Eraser, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface ChatHeaderProps {
  clearChat: () => void;
  saveChat: () => void;
}

export default function ChatHeader({ clearChat, saveChat }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <h1 className="text-xl font-semibold font-headline">Gemini Local Chat</h1>
      <div className="flex items-center gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={saveChat}>
                <Save className="size-5" />
                <span className="sr-only">Save Chat</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Save Chat</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={clearChat}>
                <Eraser className="size-5" />
                <span className="sr-only">Clear Chat</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear Chat</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <ThemeToggle />
      </div>
    </div>
  );
}
