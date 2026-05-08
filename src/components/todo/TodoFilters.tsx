import React from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { FilterType } from '@/pages/HomePage';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Trash } from 'lucide-react';
interface TodoFiltersProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}
export function TodoFilters({ activeFilter, onFilterChange }: TodoFiltersProps) {
  const todos = useTodoStore((s) => s.todos);
  const clearCompleted = useTodoStore((s) => s.clearCompleted);
  const completedCount = todos.filter((t) => t.completed).length;
  return (
    <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
      <Tabs 
        value={activeFilter} 
        onValueChange={(v) => onFilterChange(v as FilterType)}
        className="w-full sm:w-auto"
      >
        <TabsList className="bg-secondary/50 p-1 rounded-xl w-full sm:w-auto">
          <TabsTrigger value="all" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:text-orange-500 data-[state=active]:shadow-sm">
            All
          </TabsTrigger>
          <TabsTrigger value="active" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:text-orange-500 data-[state=active]:shadow-sm">
            Active
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:text-orange-500 data-[state=active]:shadow-sm">
            Done
          </TabsTrigger>
        </TabsList>
      </Tabs>
      {completedCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearCompleted}
          className="text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all h-10 px-4"
        >
          <Trash className="h-4 w-4 mr-2" />
          Clear completed
        </Button>
      )}
    </div>
  );
}