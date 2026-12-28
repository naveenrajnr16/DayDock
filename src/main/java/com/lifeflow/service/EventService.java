package com.lifeflow.service;

import com.lifeflow.dto.EventRequest;
import com.lifeflow.dto.EventResponse;
import com.lifeflow.entity.Event;
import com.lifeflow.entity.User;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.EventRepository;
import com.lifeflow.repository.UserRepository;
import com.lifeflow.security.EncryptionUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Service class for event operations.
 * Handles CRUD operations strictly scoped to the authenticated user,
 * with AES-256-GCM encryption at rest for private events and reminder tracking.
 */
@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EncryptionUtil encryptionUtil;

    public List<EventResponse> getAllEvents(String email) {
        User user = getUser(email);

        return eventRepository.findAllByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public EventResponse getEventById(Long id, String email) {
        User user = getUser(email);
        Event event = getOwnedEvent(id, user);
        return mapToResponse(event);
    }

    public EventResponse createEvent(EventRequest request, String email) {
        User user = getUser(email);

        Event event = new Event();
        applyRequestFields(event, request);
        event.setReminderSent(false);
        event.setUser(user);

        Event savedEvent = eventRepository.save(event);
        return mapToResponse(savedEvent);
    }

    public EventResponse updateEvent(Long id, EventRequest request, String email) {
        User user = getUser(email);
        Event event = getOwnedEvent(id, user);

        boolean scheduleChanged = !Objects.equals(event.getStartDateTime(), request.getStartDateTime());
        boolean reminderChanged = !Objects.equals(event.getReminderMinutesBefore(), request.getReminderMinutesBefore());

        applyRequestFields(event, request);

        // Reset reminderSent if the user rescheduled the event or changed the reminder setting
        if (scheduleChanged || reminderChanged) {
            event.setReminderSent(false);
        }

        Event updatedEvent = eventRepository.save(event);
        return mapToResponse(updatedEvent);
    }

    public void deleteEvent(Long id, String email) {
        User user = getUser(email);
        Event event = getOwnedEvent(id, user);
        eventRepository.delete(event);
    }

    // ==================== Private Helper Methods ====================

    private Event getOwnedEvent(Long id, User user) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));

        if (!event.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Access denied.");
        }
        return event;
    }

    private void applyRequestFields(Event event, EventRequest request) {
        boolean isPrivate = request.isPrivate();
        event.setPrivate(isPrivate);

        if (isPrivate) {
            event.setTitle(encryptionUtil.encrypt(request.getTitle()));
            event.setDescription(encryptionUtil.encrypt(request.getDescription()));
            event.setLocation(encryptionUtil.encrypt(request.getLocation()));
        } else {
            event.setTitle(request.getTitle());
            event.setDescription(request.getDescription());
            event.setLocation(request.getLocation());
        }

        event.setStartDateTime(request.getStartDateTime());
        event.setEndDateTime(request.getEndDateTime());
        event.setCategory(request.getCategory());
        event.setPriority(request.getPriority());
        event.setStatus(request.getStatus());
        event.setReminderMinutesBefore(request.getReminderMinutesBefore());
        if (event.getReminderSent() == null) {
            event.setReminderSent(false);
        }
    }

    private EventResponse mapToResponse(Event event) {
        String title = event.isPrivate() ? encryptionUtil.decrypt(event.getTitle()) : event.getTitle();
        String description = event.isPrivate() ? encryptionUtil.decrypt(event.getDescription()) : event.getDescription();
        String location = event.isPrivate() ? encryptionUtil.decrypt(event.getLocation()) : event.getLocation();

        return new EventResponse(
                event.getId(),
                title,
                description,
                event.getStartDateTime(),
                event.getEndDateTime(),
                location,
                event.getCategory(),
                event.getPriority(),
                event.getStatus(),
                event.isPrivate(),
                event.getReminderMinutesBefore(),
                Boolean.TRUE.equals(event.getReminderSent()),
                event.getCreatedAt()
        );
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
}
