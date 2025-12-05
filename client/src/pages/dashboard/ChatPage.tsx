import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Search, MoreVertical } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { api, Conversation, Message, Role } from "@/lib/storage";
import { cn } from "@/lib/utils";

interface ChatPageProps {
  role: Role;
}

export default function ChatPage({ role }: ChatPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load conversations
  useEffect(() => {
    const convs = api.getConversations(role);
    setConversations(convs);
    if (convs.length > 0 && !activeConversation) {
      setActiveConversation(convs[0].id);
    }
  }, [role]);

  // Load messages for active conversation
  useEffect(() => {
    if (activeConversation) {
      const msgs = api.getMessages(activeConversation);
      setMessages(msgs);
    }
  }, [activeConversation]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversation) return;

    const senderName = role === "student" ? "Alex Morgan" : "Prof. Alan Turing"; // Mock names based on role
    
    const newMsg = api.sendMessage(activeConversation, role, senderName, inputText);
    setMessages([...messages, newMsg]);
    setInputText("");
    
    // Refresh conversation list to show new preview
    setConversations(api.getConversations(role));
  };

  const activeConvDetails = conversations.find(c => c.id === activeConversation);
  const otherName = role === "student" ? activeConvDetails?.teacherName : activeConvDetails?.studentName;

  return (
    <DashboardLayout role={role}>
      <div className="h-[calc(100vh-8rem)] flex gap-6">
        {/* Sidebar - Conversation List */}
        <Card className="w-80 flex flex-col border-r">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-8" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="flex flex-col">
              {conversations.map((conv) => {
                 const isActive = conv.id === activeConversation;
                 const name = role === "student" ? conv.teacherName : conv.studentName;
                 return (
                   <button
                     key={conv.id}
                     onClick={() => setActiveConversation(conv.id)}
                     className={cn(
                       "flex items-start gap-3 p-4 text-left hover:bg-muted/50 transition-colors border-b last:border-0",
                       isActive && "bg-muted"
                     )}
                   >
                     <Avatar>
                       <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                     </Avatar>
                     <div className="flex-1 overflow-hidden">
                       <div className="flex justify-between items-baseline">
                         <span className="font-medium text-sm">{name}</span>
                         <span className="text-xs text-muted-foreground">
                           {new Date(conv.lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                         </span>
                       </div>
                       <p className="text-xs text-muted-foreground truncate mt-1 font-medium">
                         {conv.lastMessagePreview}
                       </p>
                     </div>
                   </button>
                 );
              })}
            </div>
          </ScrollArea>
        </Card>

        {/* Chat Window */}
        <Card className="flex-1 flex flex-col shadow-lg border-none">
          {/* Chat Header */}
          <div className="p-4 border-b flex justify-between items-center bg-card rounded-t-xl">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{otherName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold">{otherName}</h3>
                <span className="text-xs text-green-500 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span> Online
                </span>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-muted/5 space-y-4" ref={scrollRef}>
            {messages.map((msg) => {
              const isMe = msg.senderRole === role;
              return (
                <div key={msg.id} className={cn("flex", isMe ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow-sm",
                    isMe 
                      ? "bg-primary text-primary-foreground rounded-br-none" 
                      : "bg-white dark:bg-muted text-foreground rounded-bl-none border"
                  )}>
                    <p>{msg.text}</p>
                    <span className={cn(
                      "text-[10px] block mt-1 opacity-70",
                      isMe ? "text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-card border-t rounded-b-xl">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                placeholder="Type your message..." 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon" disabled={!inputText.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
