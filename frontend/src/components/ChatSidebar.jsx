import { useState } from "react";
import { Button } from "./ui/button";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { 
  Menu,
  X,
  MessageSquare, 
  Plus,
  MoreHorizontal,
  Trash2,
  Edit,
  History
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";


export const ChatSidebar = ({ isOpen, onToggle, messages }) => {
  const [chatSessions, setChatSessions] = useState([
    {
      id: "1",
      title: "IIT Bombay Admissions",
      lastMessage: "What are the admission requirements for Computer Science?",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      messageCount: 8
    },
    {
      id: "2", 
      title: "Delhi University Fees",
      lastMessage: "Tell me about the fee structure for undergraduate courses",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      messageCount: 12
    },
    {
      id: "3",
      title: "BITS Pilani Campus Life",
      lastMessage: "What facilities are available on campus?",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      messageCount: 5
    },
    {
      id: "4",
      title: "Jadavpur University",
      lastMessage: "Information about Engineering programs",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      messageCount: 15
    }
  ]);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handleDeleteSession = (sessionId) => {
    setChatSessions(prev => prev.filter(session => session.id !== sessionId));
  };

  const handleRenameSession = (sessionId) => {
    const newTitle = prompt("Enter new name for this chat:");
    if (newTitle && newTitle.trim()) {
      setChatSessions(prev => 
        prev.map(session => 
          session.id === sessionId 
            ? { ...session, title: newTitle.trim() }
            : session
        )
      );
    }
  };

  const handleClearAllHistory = () => {
    if (window.confirm("Are you sure you want to clear all chat history? This action cannot be undone.")) {
      setChatSessions([]);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50 w-80 bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-primary" />
                </div>
                <span className="font-semibold text-sidebar-foreground">Chat History</span>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="text-sidebar-foreground hover:bg-sidebar-hover">
                  <Plus className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onToggle}
                  className="text-sidebar-foreground hover:bg-sidebar-hover lg:hidden"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Current Session */}
          {messages.length > 0 && (
            <div className="p-4 border-b border-sidebar-border">
              <div className="bg-accent rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-accent-foreground">Current Session</span>
                  <span className="text-xs text-muted-foreground">{messages.length} messages</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {messages[messages.length - 1]?.content || "New conversation"}
                </p>
              </div>
            </div>
          )}

          {/* Chat Sessions */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-muted-foreground">Recent Conversations</h3>
                {chatSessions.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearAllHistory}
                    className="text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <History className="w-3 h-3 mr-1" />
                    Clear All
                  </Button>
                )}
              </div>
              {chatSessions.map((session) => (
                <div
                  key={session.id}
                  className="group rounded-lg p-3 hover:bg-sidebar-hover cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-sidebar-foreground truncate">
                          {session.title}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {session.messageCount}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {session.lastMessage}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {formatTimestamp(session.timestamp)}
                      </span>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="w-3 h-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-popover border-gray-700">
                        <DropdownMenuItem 
                          onClick={() => handleRenameSession(session.id)}
                          className="hover:bg-accent"
                        >
                          <Edit className="w-3 h-3 mr-2" />
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteSession(session.id)}
                          className="hover:bg-accent text-destructive"
                        >
                          <Trash2 className="w-3 h-3 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <Button 
              variant="outline" 
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-hover"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Conversation
            </Button>
          </div>
        </div>
      </div>

      {/* Toggle Button for Desktop */}
      {!isOpen && (
        <Button
          variant="ghost"
          onClick={onToggle}
          className="fixed top-4 left-4 z-50 lg:relative lg:top-0 lg:left-0 bg-card border border-gray-700 hover:bg-accent"
        >
          <Menu className="w-4 h-4" />
        </Button>
      )}
    </>
  );
};