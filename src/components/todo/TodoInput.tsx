import React, { useState } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Priority } from '@/types/todo';
import { Plus, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
export function TodoInput() {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const addTodo = useTodoStore((s) => s.addTodo);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text, priority);
    setText('');
  };
  const priorityColors = {
    low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    medium: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    high: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1 group">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="h-12 px-4 rounded-xl bg-secondary/50 border-none focus-visible:ring-2 focus-visible:ring-orange-500/50 transition-all"
        />
      </div>
      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              type="button"
              variant="outline" 
              className={cn(
                "h-12 rounded-xl px-4 border transition-colors capitalize",
                priorityColors[priority]
              )}
            >
              {priority}
              <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-xl">
            {(['low', 'medium', 'high'] as Priority[]).map((p) => (
              <DropdownMenuItem 
                key={p} 
                onClick={() => setPriority(p)}
                className="capitalize"
              >
                {p}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button 
          type="submit"
          disabled={!text.trim()}
          className="h-12 w-12 sm:w-auto rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20"
        >
          <Plus className="h-5 w-5 sm:mr-2" />
          <span className="hidden sm:inline">Add</span>
        </Button>
      </div>
    </form>
  );
}