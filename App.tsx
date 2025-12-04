import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import CallModal from './components/CallModal';
import { INITIAL_CHATS, INITIAL_MESSAGES, CURRENT_USER, MOCK_USERS, GEMINI_BOT } from './constants';
import { ChatSession, Message, MessageType, MessageStatus, CallState } from './types';
import { initializeGemini, getGeminiResponseStream } from './services/geminiService';
import { GenerateContentResponse } from "@google/genai";

function App() {
  const [chats, setChats] = useState<ChatSession[]>(INITIAL_CHATS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(true); // For responsive sidebar
  const [callState, setCallState] = useState<CallState>({ isActive: false, type: 'audio', status: 'ended' });

  useEffect(() => {
    initializeGemini();
  }, []);

  // Handle active chat messages
  const activeMessages = messages.filter(m => m.chatId === activeChatId);
  const activeChat = chats.find(c => c.id === activeChatId);

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
    setIsMobileOpen(false); // Close sidebar on mobile
    
    // Mark as read
    setChats(prev => prev.map(c => 
      c.id === chatId ? { ...c, unreadCount: 0 } : c
    ));
  };

  const handleSendMessage = async (text: string) => {
    if (!activeChatId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      chatId: activeChatId,
      senderId: CURRENT_USER.id,
      content: text,
      type: MessageType.TEXT,
      timestamp: new Date(),
      status: MessageStatus.SENT
    };

    setMessages(prev => [...prev, newMessage]);
    
    // Update Chat List Preview
    setChats(prev => prev.map(c => 
      c.id === activeChatId ? { ...c, lastMessage: newMessage } : c
    ));

    // Simulate Receive / AI Response
    if (activeChatId === 'c_gemini') {
      await handleGeminiResponse(text, activeChatId);
    } else {
       // Simulate user reply after delay
       setTimeout(() => {
            setMessages(prev => prev.map(m => m.id === newMessage.id ? {...m, status: MessageStatus.DELIVERED} : m));
       }, 1000);
       setTimeout(() => {
            setMessages(prev => prev.map(m => m.id === newMessage.id ? {...m, status: MessageStatus.READ} : m));
       }, 2000);
    }
  };

  const handleGeminiResponse = async (userText: string, chatId: string) => {
      // Create a placeholder message for streaming
      const botMsgId = (Date.now() + 1).toString();
      const initialBotMessage: Message = {
          id: botMsgId,
          chatId: chatId,
          senderId: GEMINI_BOT.id,
          content: '', // Start empty
          type: MessageType.TEXT,
          timestamp: new Date(),
          status: MessageStatus.READ
      };
      
      setMessages(prev => [...prev, initialBotMessage]);

      // Set typing status
      setChats(prev => prev.map(c => c.id === chatId ? {...c, participants: [{...c.participants[0], status: 'typing...'}]} : c));

      try {
          const stream = await getGeminiResponseStream(userText);
          let fullText = '';
          
          for await (const chunk of stream) {
              const textChunk = (chunk as GenerateContentResponse).text || '';
              fullText += textChunk;
              
              setMessages(prev => prev.map(m => 
                  m.id === botMsgId ? { ...m, content: fullText } : m
              ));
          }

           // Reset status and update last message
           setChats(prev => prev.map(c => 
            c.id === chatId ? { 
                ...c, 
                participants: [{...c.participants[0], status: 'online'}],
                lastMessage: { ...initialBotMessage, content: fullText }
            } : c
           ));

      } catch (e) {
          console.error("Stream error", e);
      }
  };

  const handleStartCall = (type: 'audio' | 'video') => {
      if(!activeChat) return;
      setCallState({
          isActive: true,
          type,
          partner: activeChat.participants[0],
          status: 'calling'
      });
      // Simulate connection
      setTimeout(() => {
        setCallState(prev => ({...prev, status: 'connected'}));
      }, 2000);
  }

  const handleEndCall = () => {
      setCallState({ isActive: false, type: 'audio', status: 'ended' });
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-black">
      {/* Sidebar - hidden on mobile if chat is active */}
      <Sidebar 
        chats={chats} 
        activeChatId={activeChatId} 
        onSelectChat={handleSelectChat}
        users={MOCK_USERS}
        isMobileOpen={isMobileOpen || !activeChatId} // Show sidebar if mobile open OR no chat selected
      />

      {/* Chat Window - takes full width on mobile if active */}
      <main className={`
        flex-1 flex flex-col h-full transition-all duration-300 transform
        ${activeChatId ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
        ${!activeChatId && 'hidden md:flex items-center justify-center bg-gray-50 dark:bg-gray-900'}
        md:ml-80
      `}>
        {activeChatId && activeChat ? (
          <ChatWindow 
            chat={activeChat}
            messages={activeMessages}
            currentUser={CURRENT_USER}
            onSendMessage={handleSendMessage}
            onBack={() => {
                setActiveChatId(null);
                setIsMobileOpen(true);
            }}
            onStartCall={handleStartCall}
          />
        ) : (
          <div className="text-center p-8">
             <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">👋</span>
             </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Welcome to Nexus</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">
              Select a chat to start messaging. Secure, fast, and now powered by Gemini AI.
            </p>
            <div className="mt-8 text-sm text-gray-400">
                <p>End-to-End Encrypted</p>
            </div>
          </div>
        )}
      </main>

      {/* Call Modal Overlay */}
      <CallModal callState={callState} onEndCall={handleEndCall} />
    </div>
  );
}

export default App;
