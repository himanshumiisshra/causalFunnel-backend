import mongoose, { Schema } from 'mongoose';
import { IEventDocument } from '../interfaces/IEvent';

const EventSchema = new Schema<IEventDocument>(
  {
    sessionId: { type: String, required: true, index: true },
    eventType: { type: String, required: true, enum: ['PAGE_VIEW', 'CLICK', 'KEYBOARD', 'SCROLL'] },
    url: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    x: { type: Number },
    y: { type: Number },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const EventModel = mongoose.model<IEventDocument>('Event', EventSchema);