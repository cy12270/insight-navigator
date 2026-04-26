
"use client";

import { useState } from "react";
import { useAppStore, Document } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, Plus, Trash2, Search, FileDown, Layers } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { summarizeUploadedDocument } from "@/ai/flows/summarize-uploaded-document";
import { useToast } from "@/hooks/use-toast";

export function DocumentSidebar() {
  const { documents, addDocument, removeDocument, addMessage, isProcessing, setIsProcessing } = useAppStore();
  const { toast } = useToast();
  const [url, setUrl] = useState("");
  const [isUrlLoading, setIsUrlLoading] = useState(false);

  const handleAddUrl = async () => {
    if (!url.trim()) {
      toast({ title: "Enter a URL", description: "Paste a web page URL before clicking Add." });
      return;
    }

    let normalizedUrl: string;
    try {
      normalizedUrl = new URL(url.trim()).toString();
    } catch {
      toast({ variant: "destructive", title: "Invalid URL", description: "Please enter a valid web page address." });
      return;
    }

    setIsUrlLoading(true);
    setIsProcessing(true);

    try {
      const response = await fetch("/api/fetch-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalizedUrl }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch URL");
      }

      const data = await response.json();
      const newDoc: Document = {
        id: Math.random().toString(36).slice(2, 2 + 9),
        name: data.title || normalizedUrl,
        content: data.content,
        size: `${Math.max(1, Math.round(data.content.length / 1024))} KB`,
        uploadedAt: new Date().toLocaleDateString(),
        type: "text/html",
      };
      addDocument(newDoc);
      setUrl("");
      toast({ title: "URL Added", description: `Imported content from ${new URL(data.sourceUrl).host}.` });
    } catch (error) {
      toast({ variant: "destructive", title: "URL Import Failed", description: "Unable to fetch readable content from that page." });
    } finally {
      setIsUrlLoading(false);
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const newDoc: Document = {
        id: Math.random().toString(36).slice(2, 2 + 9),
        name: file.name,
        content: content,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        uploadedAt: new Date().toLocaleDateString(),
        type: file.type || 'text/plain',
      };
      addDocument(newDoc);
      toast({
        title: "Document Uploaded",
        description: `${file.name} has been added to your knowledge base.`,
      });
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = '';
  };

  const handleSummarize = async (doc: Document) => {
    setIsProcessing(true);
    addMessage({ role: 'user', text: `Can you summarize ${doc.name}?` });
    try {
      const result = await summarizeUploadedDocument({ documentContent: doc.content });
      addMessage({ role: 'ai', text: result.summary });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Summarization Failed",
        description: "An error occurred while analyzing the document.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full border-r bg-card/30 backdrop-blur-sm w-80 shrink-0">
      <div className="p-4 border-b space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Layers className="w-5 h-5 text-accent" />
            Knowledge Base
          </h2>
          <div className="relative">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".txt,.pdf,.csv"
              onChange={handleFileUpload}
            />
            <label htmlFor="file-upload">
              <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full" asChild>
                <span><Plus className="w-4 h-4" /></span>
              </Button>
            </label>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search documents..." className="pl-9 h-9 bg-background/50" />
        </div>
        <div className="relative">
          <Input
            placeholder="Paste a web page URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="pr-24 h-9 bg-background/50"
          />
          <Button
            size="sm"
            className="absolute right-1 top-1/2 -translate-y-1/2"
            onClick={handleAddUrl}
            disabled={isUrlLoading || isProcessing}
          >
            Add
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {documents.length === 0 ? (
            <div className="text-center py-10 opacity-50 space-y-2">
              <FileText className="w-10 h-10 mx-auto" />
              <p className="text-sm">No documents uploaded yet.</p>
            </div>
          ) : (
            documents.map((doc) => (
              <Card key={doc.id} className="p-3 group hover:border-accent/50 transition-colors bg-secondary/20">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 overflow-hidden min-w-0">
                    <div className="p-2 rounded-lg bg-background flex-shrink-0">
                      <FileText className="w-4 h-4 text-accent" />
                    </div>
                    <div className="overflow-hidden min-w-0 w-44">
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                      <p className="text-[10px] text-muted-foreground">{doc.size} • {doc.uploadedAt}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-destructive hover:bg-destructive/10"
                      onClick={() => removeDocument(doc.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 h-7 text-[10px] bg-background/50"
                    onClick={() => handleSummarize(doc)}
                  >
                    Summarize
                  </Button>
                  <Button variant="outline" size="sm" className="h-7 w-7 p-0 bg-background/50">
                    <FileDown className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
