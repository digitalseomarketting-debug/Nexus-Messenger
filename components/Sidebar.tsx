import React, { useState } from 'react';
import { Search, Plus, Menu, UserCircle, Settings } from 'lucide-react';
import { ChatSession, User } from '../types';

interface SidebarProps {
  chats: ChatSession[];
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
  users: User[]; // To lookup participants
  isMobileOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ chats, activeChatId, onSelectChat, users, isMobileOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getChatName = (chat: ChatSession) => {
    if (chat.isGroup) return chat.groupName;
    return chat.participants[0].name;
  };

  const getChatAvatar = (chat: ChatSession) => {
    if (chat.isGroup) return chat.groupAvatar;
    return chat.participants[0].avatar;
  };

  const getChatStatus = (chat: ChatSession) => {
      if(chat.isGroup) return '';
      return chat.participants[0].status;
  }

  const filteredChats = chats.filter(chat => 
    getChatName(chat)?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTime = (date?: Date) => {
    if (!date) return '';
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 24 * 60 * 60 * 1000) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString();
  };

  return (
    <div className={`
      fixed inset-y-0 left-0 z-20 w-full md:w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform duration-300 transform
      ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            N
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-800 dark:text-white">Nexus</h1>
        </div>
        <div className="flex gap-2 text-gray-500 dark:text-gray-400">
          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition">
            <Plus size={20} />
          </button>
          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-gray-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map(chat => {
          const isActive = chat.id === activeChatId;
          const status = getChatStatus(chat);
          
          return (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`
                group flex items-center p-3 cursor-pointer transition-colors duration-200
                ${isActive ? 'bg-blue-50 dark:bg-gray-800/50 border-l-4 border-blue-500' : 'hover:bg-gray-50 dark:hover:bg-gray-800/30 border-l-4 border-transparent'}
              `}
            >
              <div className="relative">
                <img
                  src={getChatAvatar(chat)}
                  alt="Avatar"
                  className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                />
                 {status === 'online' && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
                 )}
              </div>
              
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`text-sm font-semibold truncate ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>
                    {getChatName(chat)}
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {formatTime(chat.lastMessage?.timestamp)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate pr-2">
                    {status === 'typing...' ? <span className="text-blue-500 italic">typing...</span> : chat.lastMessage?.content}
                  </p>
                  {chat.unreadCount > 0 && (
                    <span className="flex-shrink-0 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Bottom Profile Bar */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex items-center gap-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 transition">
        <img src="https://picsum.photos/id/64/200/200" className="w-9 h-9 rounded-full" />
        <div className="flex-1">
           <p className="text-sm font-medium text-gray-900 dark:text-white">My Status</p>
           <p className="text-xs text-gray-500">Online</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
