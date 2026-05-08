export type Priority = 'low' | 'medium' | 'high';
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
}
export interface TodoStore {
  todos: Todo[];
  isHydrated: boolean;
  addTodo: (text: string, priority: Priority) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  reorderTodos: (activeId: string, overId: string) => void;
  clearCompleted: () => void;
  setHydrated: () => void;
}