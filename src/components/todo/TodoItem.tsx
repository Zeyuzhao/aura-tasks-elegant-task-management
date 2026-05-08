import React from 'react';
import { Todo } from '@/types/todo';
import { useTodoStore } from '@/store/useTodoStore';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
interface TodoItemProps {
  todo: Todo;
}
export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const priorityColors = {
    low: 'bg-blue-500',
    medium: 'bg-orange-500',
    high: 'bg-rose-500',
  };
  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: -20 }}
      className={cn(
        "group flex items-center gap-3 p-4 bg-secondary/30 hover:bg-secondary/60 border border-border/50 rounded-2xl transition-all duration-200",
        isDragging && "z-50 shadow-2xl scale-[1.02] bg-background border-orange-500/50",
        todo.completed && "opacity-75"
      )}
    >
      <button 
        {...attributes} 
        {...listeners} 
        className="cursor-grab active:cursor-grabbing p-1 hover:bg-secondary rounded-md text-muted-foreground/50 group-hover:text-muted-foreground transition-colors"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => toggleTodo(todo.id)}
        className="h-6 w-6 rounded-lg border-2 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 transition-all duration-300"
      />
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-base transition-all duration-500 truncate",
          todo.completed && "line-through text-muted-foreground italic"
        )}>
          {todo.text}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <div className={cn("h-1.5 w-1.5 rounded-full", priorityColors[todo.priority])} />
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
            {todo.priority}
          </span>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 h-9 w-9 rounded-xl text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-all"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </motion.div>
  );
}