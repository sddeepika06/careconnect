'use client';

import { useState, useRef, useEffect } from 'react';
import { aiSymptomRecommender, AISymptomRecommenderOutput } from '@/ai/flows/ai-symptom-recommender';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Send, Loader2, X, MessageCircle, AlertTriangle, ShieldCheck, Heart, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'assistant';
  content: string | AISymptomRecommenderOutput;
};

export function SymptomChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I am your CareConnect AI Assistant. Describe your symptoms for a preliminary assessment and hospital recommendations in Coimbatore.'
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await aiSymptomRecommender({ symptoms: userMessage });
      setMessages(prev => [...prev, { role: 'assistant', content: result }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I encountered an error. Please try again or consult a healthcare professional.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 flex items-center justify-center animate-bounce"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      ) : (
        <Card className="w-[320px] sm:w-[450px] h-[550px] flex flex-col shadow-2xl border-primary/20 animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="bg-primary text-primary-foreground p-4 rounded-t-lg flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <div>
                <CardTitle className="text-sm font-bold">Coimbatore Health Assistant</CardTitle>
                <CardDescription className="text-[10px] text-primary-foreground/70">Google Gemini AI Engine</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-primary-foreground hover:bg-white/10 h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden bg-muted/5">
            <ScrollArea className="h-full p-4" ref={scrollRef}>
              <div className="space-y-4 pb-4">
                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[90%] rounded-2xl p-3 text-sm shadow-sm", 
                      msg.role === 'user' ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-white border rounded-tl-none")}>
                      {typeof msg.content === 'string' ? (
                        <p className="leading-relaxed">{msg.content}</p>
                      ) : (
                        <div className="space-y-3">
                          <div className="pb-2 border-b border-muted/20">
                            <p className="font-bold text-xs flex items-center gap-1 text-accent">
                              <ShieldCheck className="h-3 w-3" /> Assessment
                            </p>
                            <p className="text-xs mt-1 text-muted-foreground">{msg.content.assessment}</p>
                          </div>
                          
                          {msg.content.suggestedHospitals && msg.content.suggestedHospitals.length > 0 && (
                            <div className="pb-2 border-b border-muted/20">
                              <p className="font-bold text-xs flex items-center gap-1 text-green-600">
                                <MapPin className="h-3 w-3" /> Recommended Facilities
                              </p>
                              <div className="mt-2 space-y-2">
                                {msg.content.suggestedHospitals.map((hosp, idx) => (
                                  <div key={idx} className="p-2 bg-muted/30 rounded border text-[11px]">
                                    <p className="font-bold text-primary">{hosp.name}</p>
                                    <p className="text-muted-foreground truncate">{hosp.location}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div>
                            <p className="font-bold text-xs flex items-center gap-1 text-primary">
                              <Heart className="h-3 w-3" /> Next Steps
                            </p>
                            <ul className="list-disc list-inside text-[10px] mt-1 space-y-0.5 text-muted-foreground">
                              {msg.content.recommendations.map((r, idx) => <li key={idx}>{r}</li>)}
                            </ul>
                          </div>
                          <div className="text-[8px] italic text-muted-foreground/60 leading-tight">
                            {msg.content.disclaimer}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border rounded-2xl p-3 text-xs flex items-center gap-2 shadow-sm">
                      <Loader2 className="h-3 w-3 animate-spin text-primary" />
                      Google AI is analyzing symptoms...
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="p-3 border-t bg-white rounded-b-lg">
            <form onSubmit={handleSubmit} className="flex w-full gap-2">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. My child has a high fever..."
                className="rounded-full text-xs h-9 border-muted"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" className="rounded-full h-9 w-9 shrink-0" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
