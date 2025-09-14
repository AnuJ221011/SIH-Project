import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  Globe, 
  Languages, 
  Send, 
  Mic, 
  MicOff, 
  LogOut,
  Edit,
  ChevronDown
} from "lucide-react";
import { ChatSidebar } from "./ChatSidebar";
import { LoginModal } from "./LoginModal";
import { SignupModal } from "./SignupModal";
import { ThemeToggle } from "./ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export const ChatInterface = ({ onBackToLanding }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showCollegeInput, setShowCollegeInput] = useState(false);
  const [collegeUrl, setCollegeUrl] = useState("");
  const [currentMessage, setCurrentMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [messages, setMessages] = useState([]);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  const languages = [
    "English", "हिंदी (Hindi)", "தமிழ் (Tamil)", "తెలుగు (Telugu)", 
    "ಕನ್ನಡ (Kannada)", "മലയാളം (Malayalam)", "বাংলা (Bengali)",
    "ગુજરાતી (Gujarati)", "मराठी (Marathi)", "ਪੰਜਾਬੀ (Punjabi)",
    "español (Spanish)", "français (French)", "Deutsch (German)"
  ];

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      content: currentMessage,
      sender: "user",
      timestamp: new Date(),
    };

    // Mock bot response with suggestions
    const botResponse = {
      id: (Date.now() + 1).toString(),
      content: "I'd be happy to help you with information about this college! However, to provide accurate details, I need to analyze the college website first. Could you please enter the college URL above?",
      sender: "bot",
      timestamp: new Date(),
      suggestions: [
        "What are the admission requirements?",
        "Tell me about the available courses",
        "What are the fees for different programs?"
      ]
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setCurrentMessage("");
  };

  const handleSuggestionClick = (suggestion) => {
    setCurrentMessage(suggestion);
  };

  const handleEditMessage = (messageId) => {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      setEditingMessageId(messageId);
      setEditingContent(message.content);
    }
  };

  const handleSaveEdit = () => {
    if (editingContent.trim()) {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === editingMessageId 
            ? { ...msg, content: editingContent.trim() }
            : msg
        )
      );
    }
    setEditingMessageId(null);
    setEditingContent("");
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditingContent("");
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <ChatSidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        messages={messages}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-800 p-4 flex items-center justify-between bg-card">
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Languages className="w-4 h-4" />
                  {selectedLanguage}
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border-gray-700 max-h-60 overflow-y-auto">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className="hover:bg-accent"
                  >
                    {lang}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* College URL Button */}
            <Button
              variant="outline"
              onClick={() => setShowCollegeInput(!showCollegeInput)}
              className="flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              Enter College URL
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              variant="ghost" 
              onClick={() => setShowLogin(true)}
              className="text-gray-300 hover:text-primary"
            >
              Login
            </Button>
            <Button 
              variant="ghost" 
              onClick={onBackToLanding}
              className="text-gray-300 hover:text-primary"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Exit
            </Button>
          </div>
        </header>

        {/* College URL Input (Collapsible) */}
        {showCollegeInput && (
          <div className="p-4 bg-gray-850 border-b border-gray-700">
            <div className="flex gap-2 max-w-2xl">
              <Input
                placeholder="Enter college website URL (e.g., https://www.university.edu)"
                value={collegeUrl}
                onChange={(e) => setCollegeUrl(e.target.value)}
                className="bg-input border-gray-600 focus:border-gray-500"
              />
              <Button className="bg-primary hover:bg-primary/90">
                Analyze
              </Button>
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Welcome Section or Chat Messages */}
          {messages.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="text-center max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-gray-300 bg-clip-text text-transparent">
                  InfoCampus
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                  Enter the URL of the college website you want to get info
                </p>
                <div className="bg-card border border-gray-700 rounded-xl p-6">
                  <div className="flex gap-2 mb-4">
                    <Input
                      placeholder="Enter college website URL"
                      value={collegeUrl}
                      onChange={(e) => setCollegeUrl(e.target.value)}
                      className="bg-input border-gray-600 focus:border-gray-500"
                    />
                    <Button className="bg-primary hover:bg-primary/90">
                      Analyze
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500">
                    Once you enter a college URL, you can start asking questions about admissions, courses, fees, and more.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                     <div className={`max-w-3xl rounded-2xl p-4 ${
                       message.sender === "user" 
                         ? "bg-chat-bubble-user text-primary" 
                         : "bg-chat-bubble-bot text-foreground"
                     }`}>
                       {editingMessageId === message.id ? (
                         <div className="space-y-2">
                           <Input
                             value={editingContent}
                             onChange={(e) => setEditingContent(e.target.value)}
                             className="bg-transparent border border-gray-500"
                             onKeyPress={(e) => {
                               if (e.key === "Enter") handleSaveEdit();
                               if (e.key === "Escape") handleCancelEdit();
                             }}
                           />
                           <div className="flex gap-2 justify-end">
                             <Button size="sm" variant="ghost" onClick={handleCancelEdit}>
                               Cancel
                             </Button>
                             <Button size="sm" onClick={handleSaveEdit}>
                               Save
                             </Button>
                           </div>
                         </div>
                       ) : (
                         <div className="flex items-start justify-between">
                           <p className="whitespace-pre-wrap">{message.content}</p>
                           {message.sender === "user" && (
                             <Button
                               variant="ghost"
                               size="sm"
                               className="ml-2 opacity-50 hover:opacity-100"
                               onClick={() => handleEditMessage(message.id)}
                             >
                               <Edit className="w-3 h-3" />
                             </Button>
                           )}
                         </div>
                       )}
                     </div>
                  </div>
                  
                  {/* Suggestions for bot messages */}
                  {message.sender === "bot" && message.suggestions && (
                    <div className="flex flex-wrap gap-2 ml-2">
                      {message.suggestions.map((suggestion, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="bg-chat-suggestion border-gray-600 hover:bg-accent text-sm"
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-800 bg-card">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-2 items-end">
                <div className="flex-1 bg-chat-input-bg border border-gray-600 rounded-2xl flex items-center">
                  <Input
                    placeholder="Ask about admissions, courses, fees, or anything else..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="border-0 bg-transparent focus:ring-0 rounded-2xl"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleVoiceToggle}
                    className={`mr-2 ${isRecording ? "text-red-400" : "text-gray-400"}`}
                  >
                    {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!currentMessage.trim()}
                  className="bg-primary hover:bg-primary/90 rounded-2xl px-6"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <LoginModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)}
        onSignupClick={() => {
          setShowLogin(false);
          setShowSignup(true);
        }}
      />
      <SignupModal 
        isOpen={showSignup} 
        onClose={() => setShowSignup(false)}
        onLoginClick={() => {
          setShowSignup(false);
          setShowLogin(true);
        }}
      />
    </div>
  );
};