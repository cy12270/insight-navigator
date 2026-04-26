"use client";

import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Sparkles, User, Bot, Loader2, Info } from "lucide-react";
import { askDocumentQAndA } from "@/ai/flows/ask-document-q-and-a";
import { useToast } from "@/hooks/use-toast";

export function ChatInterface() {
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);
  const { messages, addMessage, documents, isProcessing, setIsProcessing } = useAppStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    if (documents.length === 0) {
      toast({
        title: "No Context",
        description: "Please upload at least one document for the AI to analyze.",
      });
      return;
    }

    const currentInput = input;
    setInput("");
    addMessage({ role: 'user', text: currentInput });
    setIsProcessing(true);

    try {
      // Concatenate all document contents as the context for RAG
      const context = documents.map(d => `--- Document: ${d.name} ---\n${d.content}`).join('\n\n');
      
      const result = await askDocumentQAndA({
        question: currentInput,
        documentContent: context
      });

      addMessage({ role: 'ai', text: result.answer });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The AI encountered an error while processing your request.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full flex-1 overflow-hidden">
      <div className="p-4 border-b flex items-center justify-between bg-card/10 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">Insight Assistant</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              RAG Engine Active • {documents.length} Source Documents
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" title="View Source Info">
          <Info className="w-4 h-4 text-muted-foreground" />
        </Button>
      </div>

      <ScrollArea className="flex-1 p-6" viewportRef={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/20">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
              )}
              <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <p className="text-[10px] mt-1 opacity-40 text-right">
                  {mounted ? msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                </p>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/20">
                  <User className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </div>
          ))}
          {isProcessing && (
            <div className="flex gap-4 justify-start animate-in fade-in slide-in-from-bottom-2">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/20">
                <Loader2 className="w-4 h-4 text-accent animate-spin" />
              </div>
              <div className="chat-bubble-ai flex items-center gap-2">
                <span className="text-sm italic opacity-70">Analyzing sources...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t bg-card/20">
        <div className="max-w-3xl mx-auto flex gap-2">
          <Input 
            placeholder="Ask a complex question about your documents..." 
            className="flex-1 bg-background/50 border-white/10"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button 
            className="bg-accent hover:bg-accent/90" 
            onClick={handleSend}
            disabled={isProcessing}
          >
            {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>
        <p className="text-[10px] text-center mt-3 text-muted-foreground">
          Insight Navigator uses RAG to answer based solely on your uploaded content.
        </p>
      </div>
    </div>
  );
}
