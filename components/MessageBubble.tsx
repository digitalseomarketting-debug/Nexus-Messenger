import React from 'react';
import { Check, CheckCheck, File, MapPin, Play } from 'lucide-react';
import { Message, MessageType, MessageStatus } from '../types';

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isMe }) => {
  const isSystem = message.type === MessageType.SYSTEM;

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs px-3 py-1 rounded-full shadow-sm">
          {message.content}
        </span>
      </div>
    );
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex w-full mb-3 ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`
          relative max-w-[80%] md:max-w-[60%] rounded-2xl px-4 py-2 shadow-sm
          ${isMe 
            ? 'bg-blue-600 text-white rounded-br-none' 
            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-none border border-gray-200 dark:border-gray-700'
          }
        `}
      >
        {/* Render Content Based on Type */}
        {message.type === MessageType.TEXT && (
          <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
        )}

        {message.type === MessageType.IMAGE && (
          <div className="mb-1 mt-1">
             <img src={message.content} alt="Attachment" className="rounded-lg max-h-60 object-cover w-full" />
          </div>
        )}

        {message.type === MessageType.VOICE && (
            <div className="flex items-center gap-3 min-w-[200px] py-2">
                <button className={`p-2 rounded-full ${isMe ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white'}`}>
                    <Play size={16} fill="currentColor" />
                </button>
                <div className="flex-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-current opacity-70"></div>
                </div>
                <span className="text-xs opacity-80">0:15</span>
            </div>
        )}

        {/* Footer: Time & Status */}
        <div className={`flex items-center justify-end gap-1 mt-1 ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
          <span className="text-[10px]">{formatTime(message.timestamp)}</span>
          {isMe && (
            <span>
              {message.status === MessageStatus.READ ? (
                <CheckCheck size={14} className="text-blue-200" />
              ) : message.status === MessageStatus.DELIVERED ? (
                <CheckCheck size={14} className="opacity-70" />
              ) : (
                <Check size={14} className="opacity-70" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
