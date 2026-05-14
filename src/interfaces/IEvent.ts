import { Document } from 'mongoose';

export type EventType = 'PAGE_VIEW' | 'CLICK' | 'KEYBOARD' | 'SCROLL';

export interface IEventData {
  sessionId: string;
  eventType: EventType;
  url: string;
  timestamp: Date;
  x?: number; // Optional: Only for clicks
  y?: number; // Optional: Only for clicks
  metadata?: Record<string, any>;
}

export interface IEventDocument extends IEventData, Document {}