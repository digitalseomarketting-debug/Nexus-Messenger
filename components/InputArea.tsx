import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Paperclip, Smile, Image as ImageIcon } from 'lucide-react';

interface InputAreaProps {
  onSendMessage: (text: string) => void;
  onSendMedia: (type: 'image' | 'voice') => void;
  disabled?: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, onSendMedia, disabled }) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [text]);

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSendMessage(text);
      setText('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-3 md:p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex items-end gap-2 transition-colors duration-200">
      <div className="flex gap-1 pb-2 text-gray-500 dark:text-gray-400">
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition" disabled={disabled}>
            <PlusIcon />
        </button>
      </div>

      <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center px-4 py-2 border border-transparent focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
         <button className="p-1 mr-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition">
            <Smile size={20} />
         </button>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          disabled={disabled}
          className="w-full bg-transparent border-none focus:ring-0 resize-none max-h-32 py-2 text-gray-900 dark:text-gray-100 placeholder-gray-500 scrollbar-hide"
          rows={1}
        />
        <button className="p-1 ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition" onClick={() => onSendMedia('image')} disabled={disabled}>
             <Paperclip size={20} />
        </button>
      </div>

      <button
        onClick={text.trim() ? handleSend : () => setIsRecording(!isRecording)}
        disabled={disabled}
        className={`
          p-3 rounded-full flex-shrink-0 shadow-md transition-all transform active:scale-95
          ${text.trim() 
            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
            : isRecording ? 'bg-red-500 animate-pulse text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700'}
        `}
      >
        {text.trim() ? <Send size={20} className="ml-0.5" /> : <Mic size={20} />}
      </button>
    </div>
  );
};

// Helper Icon
const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
)

export default InputArea;
