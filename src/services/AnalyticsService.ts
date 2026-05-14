import { EventRepository } from '../repositories/EventRepository';
import { EventFactory } from '../factories/EventFactory';

export class AnalyticsService {
  // Dependency Injection via constructor
  constructor(private eventRepository: EventRepository) {}

  public async processIncomingEvent(rawPayload: any): Promise<void> {
    const validEvent = EventFactory.createEvent(rawPayload);
    await this.eventRepository.saveEvent(validEvent);
  }

  public async fetchSessionTimeline(sessionId: string) {
    return await this.eventRepository.getSessionEvents(sessionId);
  }

  public async fetchLivePulseStream() {
    return await this.eventRepository.getActiveSessions();
  }
}