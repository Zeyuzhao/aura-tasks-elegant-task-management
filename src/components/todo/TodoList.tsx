import React from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { TodoItem } from './TodoItem';
import { FilterType } from '@/pages/HomePage';
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors, 
  DragEndEvent
} from '@dnd-kit/core';
import { 
  SortableContext, 
  verticalListSortingStrategy 
} from '@dnd-kit/sortable';
import { AnimatePresence, motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import confetti from 'canvas-confetti';
interface TodoListProps {
  filter: FilterType;
}
export function TodoList({ filter }: TodoListProps) {
  const todos = useTodoStore((s) => s.todos);
  const reorderTodos = useTodoStore((s) => s.reorderTodos);
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor)
  );
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderTodos(active.id as string, over.id as string);
    }
  };
  // Celebration trigger
  React.useEffect(() => {
    if (todos.length > 0 && todos.every(t => t.completed) && filter !== 'completed') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F38020', '#171717', '#FAFAFA']
      });
    }
  }, [todos]);
  if (filteredTodos.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-20 flex flex-col items-center justify-center text-center space-y-4"
      >
        <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center">
          <Inbox className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <div className="space-y-1">
          <p className="text-foreground font-medium">No tasks found</p>
          <p className="text-sm text-muted-foreground">Enjoy your free time!</p>
        </div>
      </motion.div>
    );
  }
  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCenter} 
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={filteredTodos} strategy={verticalListSortingStrategy}>
        <div className="space-y-3 min-h-[100px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </AnimatePresence>
        </div>
      </SortableContext>
    </DndContext>
  );
}