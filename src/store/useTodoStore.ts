import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { TodoStore, Priority, Todo } from '@/types/todo';
import { v4 as uuidv4 } from 'uuid';
import { arrayMove } from '@dnd-kit/sortable';
export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      isHydrated: false,
      addTodo: (text, priority) =>
        set((state) => ({
          todos: [
            {
              id: uuidv4(),
              text,
              completed: false,
              priority,
              createdAt: Date.now(),
            },
            ...state.todos,
          ],
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),
      reorderTodos: (activeId, overId) =>
        set((state) => {
          const oldIndex = state.todos.findIndex((t) => t.id === activeId);
          const newIndex = state.todos.findIndex((t) => t.id === overId);
          return {
            todos: arrayMove(state.todos, oldIndex, newIndex),
          };
        }),
      clearCompleted: () =>
        set((state) => ({
          todos: state.todos.filter((t) => !t.completed),
        })),
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: 'aura-tasks-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);