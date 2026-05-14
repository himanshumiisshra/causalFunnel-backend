import { EventModel } from '../models/Event';
import { IEventData, IEventDocument } from '../interfaces/IEvent';

export class EventRepository {
  public async saveEvent(eventData: IEventData): Promise<IEventDocument> {
    const event = new EventModel(eventData);
    return await event.save();
  }

  public async getSessionEvents(sessionId: string): Promise<IEventDocument[]> {
    return await EventModel.find({ sessionId }).sort({ timestamp: 1 }).exec();
  }

  public async getActiveSessions(): Promise<any[]> {
    // Aggregation pipeline to get unique sessions and their event counts
    return await EventModel.aggregate([
      { $group: { _id: '$sessionId', totalEvents: { $sum: 1 }, lastActive: { $max: '$timestamp' } } },
      { $sort: { lastActive: -1 } },
      { $limit: 20 }
    ]);
  }
}