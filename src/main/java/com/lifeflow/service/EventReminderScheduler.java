package com.lifeflow.service;

import com.lifeflow.entity.Event;
import com.lifeflow.enums.Status;
import com.lifeflow.repository.EventRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Periodically polls for upcoming events whose reminder window has arrived
 * and dispatches email notifications via Resend HTTP API.
 */
@Component
public class EventReminderScheduler {

    private static final Logger log = LoggerFactory.getLogger(EventReminderScheduler.class);

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EmailNotificationService emailNotificationService;

    @Scheduled(fixedRate = 60000)
    public void processPendingReminders() {
        LocalDateTime now = LocalDateTime.now();
        List<Event> candidates = eventRepository.findPendingReminderEvents(Status.UPCOMING, now);

        for (Event event : candidates) {
            try {
                Integer minutesBefore = event.getReminderMinutesBefore();
                if (minutesBefore == null || minutesBefore < 0) {
                    continue;
                }

                LocalDateTime triggerTime = event.getStartDateTime().minusMinutes(minutesBefore);
                if (!now.isBefore(triggerTime) && event.getStartDateTime().isAfter(now)) {
                    String recipientEmail = event.getUser().getEmail();
                    boolean sent = emailNotificationService.sendEventReminder(event, recipientEmail);
                    if (sent) {
                        event.setReminderSent(true);
                        eventRepository.save(event);
                    }
                }
            } catch (Exception ex) {
                // Isolate failures so one failed email never crashes the scheduler loop
                log.error("Failed to send reminder for event id={}: {}", event.getId(), ex.getMessage());
            }
        }
    }
}
