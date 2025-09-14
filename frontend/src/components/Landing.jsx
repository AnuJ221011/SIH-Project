import { useState } from "react";
import { Button } from "./ui/button";
import { ArrowRight, MessageSquare, Globe, Zap, Shield } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export const Landing = ({ onGetStarted, onLogin, onSignup }) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-gray-800 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-semibold">InfoCampus</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" onClick={onLogin} className="text-gray-300 hover:text-primary">
              Login
            </Button>
            <Button onClick={onSignup} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-gray-300 bg-clip-text text-transparent">
            Get Instant College Information with AI
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Simply enter any college website URL and start asking questions. Our AI assistant provides instant, accurate answers about admissions, courses, fees, and more.
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-xl"
          >
            Start Exploring <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How InfoCampus Works</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three simple steps to get all the college information you need
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6 rounded-2xl bg-gradient-card border border-gray-700">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4">1. Enter College URL</h3>
            <p className="text-gray-400">
              Simply paste the URL of any college or university website you want to learn about.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-gradient-card border border-gray-700">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4">2. Ask Questions</h3>
            <p className="text-gray-400">
              Type or speak your questions about admissions, courses, fees, campus life, and more.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-gradient-card border border-gray-700">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4">3. Get Instant Answers</h3>
            <p className="text-gray-400">
              Receive accurate, up-to-date information instantly with helpful follow-up suggestions.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose InfoCampus?</h2>
            <p className="text-gray-400 text-lg">
              The smartest way to research colleges and universities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4 p-6 rounded-xl bg-card border border-gray-700">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Multi-Language Support</h3>
                <p className="text-gray-400">
                  Ask questions in Hindi, English, Tamil, Telugu, and many other languages.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card border border-gray-700">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Instant Responses</h3>
                <p className="text-gray-400">
                  Get immediate answers without browsing through multiple web pages.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card border border-gray-700">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Smart Suggestions</h3>
                <p className="text-gray-400">
                  Get relevant follow-up questions to explore topics you might not have considered.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card border border-gray-700">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Accurate Information</h3>
                <p className="text-gray-400">
                  AI-powered responses based on the latest information from official college websites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center bg-gradient-card border border-gray-700 rounded-2xl p-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Start getting instant answers about any college or university right now.
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-xl"
          >
            Try InfoCampus Now <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2024 InfoCampus. Empowering education through AI.</p>
        </div>
      </footer>
    </div>
  );
};