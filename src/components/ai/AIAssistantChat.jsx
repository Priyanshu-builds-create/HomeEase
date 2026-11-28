import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { aiAPI } from '../../services/api';
import StatusBadge from '../common/StatusBadge';
import RatingStars from '../common/RatingStars';
import TrackBookingModal from '../booking/TrackBookingModal';

export default function AIAssistantChat() {
  const navigate = useNavigate();
  const { currentUser, setCategoryForBooking, selectProfessional, bookings } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      text: "👋 Namaste! I'm your **HomeEase AI Assistant**.\n\nI can help you find certified technicians, understand household repair issues in **English, Hindi, or Hinglish**, check pricing, track your worker, or dispatch emergency help.\n\nWe offer: Electrician, Plumber, Cleaning, Carpenter, Cook, Painter, Mechanic & Gardener services.\n\nHow can I help you today?",
      quickReplies: ['⚡ Electrician', '🔧 Plumbing', '🧹 Cleaning', '🪚 Carpenter', '🍳 Cook', '🎨 Painter', '🔧 Mechanic', '🌿 Gardener']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedTrackBooking, setSelectedTrackBooking] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, loading]);

  const handleSendMessage = async (textToSend) => {
    const text = (typeof textToSend === 'string' ? textToSend : inputValue).trim();
    if (!text || loading) return;

    const userMsgId = 'usr-' + Date.now();
    const newMessages = [
      ...messages,
      { id: userMsgId, sender: 'user', text }
    ];

    setMessages(newMessages);
    setInputValue('');
    setLoading(true);

    try {
      const response = await aiAPI.sendMessage(text, {
        userName: currentUser?.name,
        role: currentUser?.role
      });

      if (response.success) {
        setMessages([
          ...newMessages,
          {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            text: response.reply,
            intent: response.intent,
            serviceCard: response.serviceCard,
            workers: response.workers,
            trackingCard: response.trackingCard,
            emergencyCard: response.emergencyCard,
            quickReplies: response.quickReplies || []
          }
        ]);
      } else {
        throw new Error(response.message || 'Unable to process request');
      }
    } catch (error) {
      setMessages([
        ...newMessages,
        {
          id: 'ai-err-' + Date.now(),
          sender: 'ai',
          text: "I'm having a little trouble connecting to the service assistant. You can continue browsing services directly or ask again.",
          quickReplies: ['⚡ Electrician', '🔧 Plumber', '🧹 Cleaning', '🍳 Cook', '🎨 Painter', '🔧 Mechanic', '🌿 Gardener']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle service selection from AI Card
  const handleSelectService = (serviceId) => {
    setCategoryForBooking(serviceId);
    setIsOpen(false);
    navigate(`/book/${serviceId}`);
  };

  // Handle worker selection from AI Card
  const handleSelectWorker = (worker, serviceId = 'electrician') => {
    setCategoryForBooking(serviceId);
    selectProfessional(worker);
    setIsOpen(false);
    navigate(`/book/${serviceId}`);
  };

  return (
    <>
      {/* Floating AI Orb Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-lg text-xs font-bold text-gray-800 animate-in fade-in duration-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>AI Assistant</span>
            <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md">EN/HI</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open HomeEase AI Assistant"
          className={`w-14 h-14 rounded-3xl flex items-center justify-center shadow-xl transition-all duration-300 cursor-pointer ${
            isOpen
              ? 'bg-gray-900 text-white rotate-90 scale-90'
              : 'bg-gradient-to-tr from-indigo-600 via-primary to-blue-600 text-white hover:scale-105 hover:shadow-2xl shadow-indigo-500/25 ring-4 ring-indigo-500/20'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">
            {isOpen ? 'close' : 'smart_toy'}
          </span>
        </button>
      </div>

      {/* Slide-out / Floating Modern AI Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[82vh] h-[640px] bg-white rounded-3xl shadow-2xl border border-gray-200/90 flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-6 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 via-indigo-950 to-primary-dark p-4 text-white flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-indigo-300">
                  <span className="material-symbols-outlined text-xl">smart_toy</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-gray-900" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black tracking-tight">HomeEase AI</h3>
                  <span className="px-1.5 py-0.5 rounded-md bg-white/15 text-[9px] font-bold tracking-wider uppercase text-indigo-200">
                    24/7 Smart
                  </span>
                </div>
                <p className="text-[11px] text-gray-300">Instant Diagnosis & Booking Guide</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setMessages([{
                  id: 'reset-' + Date.now(),
                  sender: 'ai',
                  text: 'Chat cleared! How can I assist you with your home services?',
                  quickReplies: ['⚡ Electrician', '🔧 Plumber', '🧹 Cleaning', '🪚 Carpenter', '🍳 Cook', '🎨 Painter', '🔧 Mechanic', '🌿 Gardener']
                }])}
                title="Clear Chat"
                className="p-1.5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-lg">refresh</span>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close"
                className="p-1.5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-lg">expand_more</span>
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-surface-container-low text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-2`}
              >
                {/* Text Bubble */}
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl shadow-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white rounded-br-xs'
                      : 'bg-white text-gray-800 border border-gray-200/80 rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Rich Emergency Alert Card */}
                {msg.emergencyCard && (
                  <div className="w-full bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 space-y-3 animate-in fade-in">
                    <div className="flex items-center gap-2 text-rose-700 font-bold">
                      <span className="material-symbols-outlined text-xl text-rose-600 animate-pulse">crisis_alert</span>
                      <span>{msg.emergencyCard.title}</span>
                    </div>
                    <p className="text-[11px] text-rose-900 font-medium">{msg.emergencyCard.safetyTip}</p>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-rose-200/60">
                      <span className="font-bold text-gray-700">⚡ {msg.emergencyCard.eta}</span>
                      <button
                        onClick={() => handleSelectService(msg.emergencyCard.serviceId)}
                        className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                      >
                        Dispatch Now (₹{msg.emergencyCard.startingPrice})
                      </button>
                    </div>
                  </div>
                )}

                {/* Rich Service Recommendation Card */}
                {msg.serviceCard && (
                  <div className="w-full bg-white border border-gray-200 rounded-2xl p-3.5 space-y-3 shadow-xs animate-in fade-in">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                          <span className="material-symbols-outlined text-lg">{msg.serviceCard.icon || 'home_repair_service'}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{msg.serviceCard.title || msg.serviceCard.name}</h4>
                          <p className="text-[10px] text-gray-500">Starts at ₹{msg.serviceCard.startingPrice}</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                        ★ {msg.serviceCard.rating || 4.8}
                      </span>
                    </div>

                    {msg.serviceCard.subServices && msg.serviceCard.subServices.length > 0 && (
                      <div className="space-y-1 bg-surface-container-low p-2 rounded-xl text-[11px]">
                        {msg.serviceCard.subServices.map((sub) => (
                          <div key={sub.id} className="flex justify-between text-gray-700">
                            <span className="truncate pr-2">• {sub.name}</span>
                            <span className="font-bold text-gray-900 shrink-0">₹{sub.price}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={() => handleSelectService(msg.serviceCard.id)}
                      className="w-full py-2 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all shadow-xs flex items-center justify-center gap-1 text-xs"
                    >
                      <span>Book {msg.serviceCard.name}</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                )}

                {/* Rich Worker Recommendation Cards */}
                {msg.workers && msg.workers.length > 0 && (
                  <div className="w-full space-y-2 pt-1 animate-in fade-in">
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Top Rated Specialists</p>
                    {msg.workers.map((pro) => (
                      <div
                        key={pro.id}
                        className="bg-white border border-gray-200 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={pro.avatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
                            alt={pro.name}
                            className="w-10 h-10 rounded-xl object-cover border border-primary/20"
                          />
                          <div>
                            <p className="font-bold text-gray-900">{pro.name}</p>
                            <p className="text-[10px] text-emerald-700 font-semibold">★ {pro.rating} • {pro.experience}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleSelectWorker(pro, msg.serviceCard?.id || 'electrician')}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-bold shadow-xs transition-colors shrink-0"
                        >
                          Select Pro
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Rich Live Tracking Card */}
                {msg.trackingCard && (
                  <div className="w-full bg-white border border-primary/20 rounded-2xl p-3.5 space-y-3 shadow-xs animate-in fade-in">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400">#{msg.trackingCard.bookingId}</span>
                        <h4 className="font-bold text-gray-900">{msg.trackingCard.serviceName}</h4>
                      </div>
                      <StatusBadge status={msg.trackingCard.status} />
                    </div>

                    <div className="flex items-center gap-2.5 bg-surface-container-low p-2.5 rounded-xl text-xs">
                      <img
                        src={msg.trackingCard.professionalAvatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
                        alt={msg.trackingCard.professionalName}
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">{msg.trackingCard.professionalName}</p>
                        <p className="text-[10px] text-gray-500">Slot: {msg.trackingCard.scheduledTime}</p>
                      </div>
                      {msg.trackingCard.bookingOtp && (
                        <div className="text-right">
                          <span className="text-[9px] text-gray-400 block font-bold">PIN</span>
                          <span className="font-mono font-black text-primary text-xs">{msg.trackingCard.bookingOtp}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        const target = bookings.find(b => b.id === msg.trackingCard.bookingId || b.bookingId === msg.trackingCard.bookingId) || msg.trackingCard;
                        setSelectedTrackBooking(target);
                      }}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-xs flex items-center justify-center gap-1 text-xs"
                    >
                      <span className="material-symbols-outlined text-sm">near_me</span>
                      <span>Open Real-Time Tracker</span>
                    </button>
                  </div>
                )}

                {/* Quick Reply Chips */}
                {msg.quickReplies && msg.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.quickReplies.map((qr, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(qr)}
                        className="px-2.5 py-1 rounded-full bg-white hover:bg-indigo-50 border border-gray-200 text-indigo-700 hover:border-indigo-300 text-[11px] font-semibold transition-all shadow-2xs cursor-pointer"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-2xl max-w-[120px] shadow-xs animate-pulse">
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-gray-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything in English, Hindi, Hinglish..."
              className="flex-1 px-3.5 py-2.5 bg-surface-container rounded-2xl text-xs text-gray-900 border border-transparent focus:border-indigo-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || loading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-2xl shadow-xs transition-colors cursor-pointer flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Embedded Full Tracker Modal */}
      <TrackBookingModal
        isOpen={Boolean(selectedTrackBooking)}
        onClose={() => setSelectedTrackBooking(null)}
        booking={selectedTrackBooking}
      />
    </>
  );
}
