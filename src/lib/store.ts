
import { create } from 'zustand';

export type Document = {
  id: string;
  name: string;
  content: string;
  size: string;
  uploadedAt: string;
  type: string;
};

export type Message = {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
};

interface AppState {
  documents: Document[];
  messages: Message[];
  isProcessing: boolean;
  addDocument: (doc: Document) => void;
  removeDocument: (id: string) => void;
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  setIsProcessing: (loading: boolean) => void;
  clearHistory: () => void;
}

// In a real app, this would be persisted to Firebase Firestore
export const useAppStore = create<AppState>((set) => ({
  documents: [],
  messages: [
    {
      id: 'welcome',
      role: 'ai',
      text: "Welcome to Insight Navigator. I can help you analyze your documents. Please upload some files to get started.",
      timestamp: new Date(),
    }
  ],
  isProcessing: false,
  addDocument: (doc) => set((state) => ({ documents: [...state.documents, doc] })),
  removeDocument: (id) => set((state) => ({ documents: state.documents.filter(d => d.id !== id) })),
  addMessage: (msg) => set((state) => ({
    messages: [...state.messages, { ...msg, id: Math.random().toString(36), timestamp: new Date() }]
  })),
  setIsProcessing: (loading) => set({ isProcessing: loading }),
  clearHistory: () => set({ messages: [] }),
}));
