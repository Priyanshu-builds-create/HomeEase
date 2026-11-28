import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AIAssistantChat from '../ai/AIAssistantChat';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface relative">
      <Navbar />
      <main className="flex-1 min-w-0">{children}</main>
      <Footer />
      <AIAssistantChat />
    </div>
  );
}
