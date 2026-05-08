import React from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
export function TodoStats() {
  const todos = useTodoStore((s) => s.todos);
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Progress</p>
          <h3 className="text-2xl font-bold text-foreground">
            {completed} <span className="text-muted-foreground text-lg font-normal">of</span> {total}
          </h3>
        </div>
        <motion.span 
          key={percentage}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-orange-500 font-bold text-lg"
        >
          {percentage}%
        </motion.span>
      </div>
      <Progress value={percentage} className="h-2 bg-secondary" />
    </div>
  );
}