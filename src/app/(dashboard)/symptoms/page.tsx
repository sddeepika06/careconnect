
'use client';

import { useState, useRef, useEffect } from 'react';
import { aiSymptomRecommender, AISymptomRecommenderOutput } from '@/ai/flows/ai-symptom-recommender';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Send, Loader2, AlertTriangle, ShieldCheck, Heart } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Message = {
  role: 'user' | 'assistant';
  content: string | AISymptomRecommenderOutput;
};

export default function SymptomChecker() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I am your AI Health Assistant. Please describe the symptoms you are experiencing, and I will provide a preliminary assessment.'
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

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
      setMessages(prev => [...prev, { role: 'assistant', content: 'I am sorry, but I am unable to process your request at the moment. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Symptom Recommender</h1>
          <p className="text-muted-foreground">Preliminary health assessment powered by AI.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">Secure Assessment</span>
        </div>
      </div>

      <Alert className="bg-blue-50/50 border-blue-100">
        <AlertTriangle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary font-bold">Medical Disclaimer</AlertTitle>
        <AlertDescription className="text-muted-foreground text-xs">
          This AI tool provides information for educational purposes only and is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician for any medical concerns.
        </AlertDescription>
      </Alert>

      <Card className="flex-1 flex flex-col overflow-hidden shadow-lg border-primary/5">
        <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((message, i) => (
              <div
                key={i}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                    message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent/10 text-accent'
                  }`}>
                    {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div className={`rounded-2xl p-4 shadow-sm ${
                    message.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-none' 
                      : 'bg-white border rounded-tl-none'
                  }`}>
                    {typeof message.content === 'string' ? (
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    ) : (
                      <div className="space-y-4">
                        <div className="pb-2 border-b border-muted/20">
                           <h4 className="font-bold text-accent mb-1 flex items-center gap-1">
                             <ShieldCheck className="h-4 w-4" /> Assessment
                           </h4>
                           <p className="text-sm">{message.content.assessment}</p>
                        </div>
                        <div>
                           <h4 className="font-bold text-primary mb-2 flex items-center gap-1">
                             <Heart className="h-4 w-4" /> Recommendations
                           </h4>
                           <ul className="list-disc list-inside space-y-1">
                             {message.content.recommendations.map((rec, j) => (
                               <li key={j} className="text-xs text-muted-foreground">{rec}</li>
                             ))}
                           </ul>
                        </div>
                        <div className="p-3 bg-muted/30 rounded-lg italic text-[10px] text-muted-foreground">
                          {message.content.disclaimer}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-3 items-center text-muted-foreground">
                  <div className="h-8 w-8 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-2 text-sm bg-white border rounded-2xl px-4 py-2">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Analyzing symptoms...
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <CardFooter className="p-4 border-t bg-white">
          <form onSubmit={handleSubmit} className="flex w-full gap-2">
            <Input
              placeholder="Describe how you are feeling (e.g., I have a headache and a sore throat)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-full px-6 focus-visible:ring-primary/20"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="rounded-full bg-primary" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
