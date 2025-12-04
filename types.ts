export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  VOICE = 'VOICE',
  SYSTEM = 'SYSTEM',
  VIDEO = 'VIDEO'
}

export enum MessageStatus {
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  READ = 'READ'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'typing...';
  lastSeen?: Date;
  isBot?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string; // Text content or URL for media
  type: MessageType;
  timestamp: Date;
  status: MessageStatus;
  reactions?: Record<string, string>; // userId -> emoji
  replyToId?: string;
  duration?: number; // For voice messages in seconds
}

export interface ChatSession {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  isGroup: boolean;
  groupName?: string;
  groupAvatar?: string;
  pinned?: boolean;
}

export interface CallState {
  isActive: boolean;
  type: 'audio' | 'video';
  partner?: User;
  status: 'calling' | 'connected' | 'ended';
}