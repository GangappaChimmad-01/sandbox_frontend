'use client';

import * as RadixToast from '@radix-ui/react-toast';
import { create } from 'zustand';

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

interface ToastStore {
  toasts: Toast[];
  add: (toast: Omit<Toast, 'id'>) => void;
  remove: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  add: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id: crypto.randomUUID() }],
    })),
  remove: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export function toast(opts: Omit<Toast, 'id'>) {
  useToastStore.getState().add(opts);
}

export function Toaster() {
  const { toasts, remove } = useToastStore();

  return (
    <RadixToast.Provider swipeDirection="right">
      {toasts.map((t) => (
        <RadixToast.Root
          key={t.id}
          className={`rounded-lg border p-4 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out ${
            t.variant === 'destructive'
              ? 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200'
              : 'border bg-card text-card-foreground'
          }`}
          onOpenChange={(open) => !open && remove(t.id)}
        >
          <RadixToast.Title className="font-semibold text-sm">{t.title}</RadixToast.Title>
          {t.description && (
            <RadixToast.Description className="mt-1 text-xs text-muted-foreground">
              {t.description}
            </RadixToast.Description>
          )}
        </RadixToast.Root>
      ))}
      <RadixToast.Viewport className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80" />
    </RadixToast.Provider>
  );
}
