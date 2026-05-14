import { IEventData } from '../interfaces/IEvent';

export class EventFactory {
  public static createEvent(payload: any): IEventData {
    if (!payload.sessionId || !payload.eventType || !payload.url) {
      throw new Error('Malformed payload: Missing required base fields.');
    }

    const baseEvent: IEventData = {
      sessionId: payload.sessionId,
      eventType: payload.eventType,
      url: payload.url,
      timestamp: payload.timestamp ? new Date(payload.timestamp) : new Date(),
      metadata: payload.metadata || {},
    };

    // Specific logic for Spatial tracking
    if (payload.eventType === 'CLICK') {
      if (typeof payload.x !== 'number' || typeof payload.y !== 'number') {
        throw new Error('Malformed click event: Missing spatial coordinates (x, y).');
      }
      baseEvent.x = payload.x;
      baseEvent.y = payload.y;
    }

    return baseEvent;
  }
}