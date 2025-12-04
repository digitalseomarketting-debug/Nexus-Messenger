import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Search, ShieldCheck } from 'lucide-react';
import { ChatSession, Message, User, MessageType } from '../types';
import MessageBubble from './MessageBubble';
import InputArea from './InputArea';

interface ChatWindowProps {
  chat: ChatSession;
  messages: Message[];
  currentUser: User;
  onSendMessage: (text: string) => void;
  onBack: () => void;
  onStartCall: (type: 'audio' | 'video') => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ 
  chat, 
  messages, 
  currentUser, 
  onSendMessage, 
  onBack,
  onStartCall
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getPartner = () => chat.participants[0];
  const partner = getPartner();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMedia = (type: 'image' | 'voice') => {
      // Simulate media send
      console.log("Media send not implemented in prototype");
  }

  return (
    <div className="flex flex-col h-full bg-[#efeae2] dark:bg-[#0b141a] transition-colors duration-200 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" 
           style={{ backgroundImage: `url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")` }}>
      </div>

      {/* Header */}
      <div className="relative z-10 px-4 py-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="md:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
            <ArrowLeft size={24} />
          </button>
          
          <div className="relative cursor-pointer">
            <img 
              src={partner.avatar} 
              alt={partner.name} 
              className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700" 
            />
            {partner.status === 'online' && (
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-gray-900 bg-green-500" />
            )}
          </div>
          
          <div className="flex flex-col cursor-pointer">
            <div className="flex items-center gap-1">
                <h2 className="font-semibold text-gray-900 dark:text-white leading-tight">{chat.isGroup ? chat.groupName : partner.name}</h2>
                {partner.isBot && <span className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-[10px] px-1.5 rounded font-bold">AI</span>}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {partner.status === 'typing...' ? <span className="text-blue-500 font-medium">typing...</span> : partner.status === 'online' ? 'Online' : 'Last seen recently'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-blue-600 dark:text-blue-400">
          <button onClick={() => onStartCall('video')} className="hidden sm:block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
            <Video size={22} />
          </button>
          <button onClick={() => onStartCall('audio')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
            <Phone size={22} />
          </button>
          <button className="hidden sm:block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
            <Search size={22} />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
            <MoreVertical size={22} />
          </button>
        </div>
      </div>

      {/* Security Notice */}
      <div className="relative z-0 flex justify-center py-4">
        <div className="bg-yellow-100/80 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs px-3 py-1 rounded-lg flex items-center gap-1 shadow-sm backdrop-blur-sm">
            <ShieldCheck size={12} /> Messages are end-to-end encrypted. No one outside of this chat, not even Nexus, can read or listen to them.
        </div>
      </div>

      {/* Messages List */}
      <div className="relative z-0 flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            isMe={msg.senderId === currentUser.id} 
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative z-10">
        <InputArea onSendMessage={onSendMessage} onSendMedia={handleSendMedia} />
      </div>
    </div>
  );
};

export default ChatWindow;
