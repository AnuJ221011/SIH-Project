import { useState } from "react";
import { Landing } from "../components/Landing";
import { ChatInterface } from "../components/ChatInterface";

const Index = () => {
  const [currentView, setCurrentView] = useState("landing");

  const handleGetStarted = () => {
    setCurrentView("chat");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
  };

  const handleLogin = () => {
    // Login logic will be handled by the Landing component
  };

  const handleSignup = () => {
    // Signup logic will be handled by the Landing component  
  };

  if (currentView === "chat") {
    return <ChatInterface onBackToLanding={handleBackToLanding} />;
  }

  return (
    <Landing 
      onGetStarted={handleGetStarted}
      onLogin={handleLogin}
      onSignup={handleSignup}
    />
  );
};

export default Index;
