import { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <Card className="w-80 shadow-2xl border-primary/10 animate-in slide-in-from-bottom-10 fade-in">
          <CardHeader className="p-4 border-b flex flex-row items-center justify-between bg-primary text-primary-foreground rounded-t-lg">
            <h4 className="font-bold text-sm">Support Chat</h4>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-primary-foreground/20 text-primary-foreground"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="h-80 p-4 overflow-y-auto flex flex-col gap-3 bg-muted/10">
            <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm max-w-[85%]">
              Hello! How can we help you today?
            </div>
            <div className="bg-primary/10 p-3 rounded-lg rounded-tr-none text-sm max-w-[85%] self-end">
              I have a question about project deadlines.
            </div>
            <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm max-w-[85%]">
              Sure, I can help with that. Deadlines are listed on your dashboard calendar.
            </div>
          </CardContent>
          <CardFooter className="p-3 border-t">
            <form className="flex w-full gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Type a message..." className="h-9 text-sm" />
              <Button size="icon" className="h-9 w-9 shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      ) : (
        <Button
          size="icon"
          className="h-14 w-14 rounded-full shadow-xl hover:scale-105 transition-transform"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
