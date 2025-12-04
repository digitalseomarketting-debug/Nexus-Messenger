import { User, ChatSession, Message, MessageType, MessageStatus } from './types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'You',
  avatar: 'https://picsum.photos/id/64/200/200',
  status: 'online'
};

export const GEMINI_BOT: User = {
  id: 'gemini',
  name: 'Gemini AI',
  avatar: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg', // Placeholder or use an icon
  status: 'online',
  isBot: true
};

export const MOCK_USERS: User[] = [
  GEMINI_BOT,
  {
    id: 'u1',
    name: 'Alice Freeman',
    avatar: 'https://picsum.photos/id/65/200/200',
    status: 'online'
  },
  {
    id: 'u2',
    name: 'Bob Smith',
    avatar: 'https://picsum.photos/id/91/200/200',
    status: 'offline',
    lastSeen: new Date(Date.now() - 3600000)
  },
  {
    id: 'u3',
    name: 'Charlie Davis',
    avatar: 'https://picsum.photos/id/103/200/200',
    status: 'typing...'
  }
];

export const INITIAL_CHATS: ChatSession[] = [
  {
    id: 'c_gemini',
    participants: [GEMINI_BOT],
    unreadCount: 0,
    isGroup: false,
    pinned: true,
    lastMessage: {
      id: 'm_init_gemini',
      chatId: 'c_gemini',
      senderId: 'gemini',
      content: 'Hello! I am Gemini, your intelligent assistant. How can I help you today?',
      type: MessageType.TEXT,
      timestamp: new Date(),
      status: MessageStatus.READ
    }
  },
  {
    id: 'c1',
    participants: [MOCK_USERS[1]], // Alice
    unreadCount: 2,
    isGroup: false,
    lastMessage: {
      id: 'm1',
      chatId: 'c1',
      senderId: 'u1',
      content: 'Hey, are we still on for the meeting?',
      type: MessageType.TEXT,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: MessageStatus.DELIVERED
    }
  },
  {
    id: 'c2',
    participants: [MOCK_USERS[2]], // Bob
    unreadCount: 0,
    isGroup: false,
    lastMessage: {
      id: 'm2',
      chatId: 'c2',
      senderId: 'me',
      content: 'Sent you the files.',
      type: MessageType.TEXT,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: MessageStatus.READ
    }
  },
  {
    id: 'c3',
    participants: [MOCK_USERS[3]], // Charlie
    unreadCount: 0,
    isGroup: false,
    lastMessage: {
      id: 'm3',
      chatId: 'c3',
      senderId: 'u3',
      content: 'typing...',
      type: MessageType.SYSTEM,
      timestamp: new Date(),
      status: MessageStatus.READ
    }
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm_init_gemini',
    chatId: 'c_gemini',
    senderId: 'gemini',
    content: 'Hello! I am Gemini, your intelligent assistant. How can I help you today?',
    type: MessageType.TEXT,
    timestamp: new Date(),
    status: MessageStatus.READ
  },
  {
    id: 'm1_prev',
    chatId: 'c1',
    senderId: 'me',
    content: 'Hi Alice!',
    type: MessageType.TEXT,
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
    status: MessageStatus.READ
  },
  {
    id: 'm1',
    chatId: 'c1',
    senderId: 'u1',
    content: 'Hey, are we still on for the meeting?',
    type: MessageType.TEXT,
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    status: MessageStatus.DELIVERED
  },
  {
    id: 'm2',
    chatId: 'c2',
    senderId: 'me',
    content: 'Sent you the files.',
    type: MessageType.TEXT,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: MessageStatus.READ
  }
];
