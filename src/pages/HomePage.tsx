import React, { useState, useEffect } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { TodoInput } from '@/components/todo/TodoInput';
import { TodoList } from '@/components/todo/TodoList';
import { TodoFilters } from '@/components/todo/TodoFilters';
import { TodoStats } from '@/components/todo/TodoStats';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import { motion, AnimatePresence } from 'framer-motion';
export type FilterType = 'all' | 'active' | 'completed';
export function HomePage() {
  const isHydrated = useTodoStore((s) => s.isHydrated);
  const [filter, setFilter] = useState<FilterType>('all');
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground font-medium">
          Loading Aura...
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] transition-colors duration-500">
      <div className="fixed inset-0 bg-gradient-to-tr from-orange-500/5 via-transparent to-orange-500/5 pointer-events-none" />
      <ThemeToggle />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-16 lg:py-24 max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <header className="space-y-2 text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
                Aura <span className="text-orange-500">Tasks</span>
              </h1>
              <p className="text-muted-foreground">Focus on what matters, beautifully.</p>
            </header>
            <div className="bg-card border border-border/50 shadow-soft rounded-3xl p-6 md:p-8 space-y-8 relative overflow-hidden">
              <TodoStats />
              <TodoInput />
              <TodoList filter={filter} />
              <TodoFilters activeFilter={filter} onFilterChange={setFilter} />
            </div>
          </motion.div>
        </div>
      </main>
      <Toaster position="bottom-center" />
    </div>
  );
}