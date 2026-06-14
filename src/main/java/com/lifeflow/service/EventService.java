package com.lifeflow.service;

import com.lifeflow.dto.EventRequest;
import com.lifeflow.dto.EventResponse;
import com.lifeflow.entity.Event;
import com.lifeflow.entity.User;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.EventRepository;
import com.lifeflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service class for event operations.
 * Handles CRUD operations for events, scoped to the authenticated user.
 */
@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Get all events for the authenticated user.
     */
    public List<EventResponse> getAllEvents(String email) {
        User user = getUser(email);

        // Fetch all events belonging to the user and map to response DTOs
        return eventRepository.findAllByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a specific event by ID for the authenticated user.
     * Verifies that the event belongs to the user.
     */
    public EventResponse getEventById(Long id, String email) {
        User user = getUser(email);

        // Find the event by ID
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));

        // Verify that the event belongs to the authenticated user
        if (!event.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Event not found with id: " + id);
        }

        return mapToResponse(event);
    }

    /**
     * Create a new event for the authenticated user.
     */
    public EventResponse createEvent(EventRequest request, String email) {
        User user = getUser(email);

        // Build the event entity from the request DTO
        Event event = new Event();
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setStartDateTime(request.getStartDateTime());
        event.setEndDateTime(request.getEndDateTime());
        event.setLocation(request.getLocation());
        event.setCategory(request.getCategory());
        event.setPriority(request.getPriority());
        event.setStatus(request.getStatus());
        event.setUser(user);

        // Save the event to the database
        Event savedEvent = eventRepository.save(event);

        return mapToResponse(savedEvent);
    }

    /**
     * Update an existing event for the authenticated user.
     * Verifies ownership before updating.
     */
    public EventResponse updateEvent(Long id, EventRequest request, String email) {
        User user = getUser(email);

        // Find the event by ID
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));

        // Verify that the event belongs to the authenticated user
        if (!event.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Event not found with id: " + id);
        }

        // Update the event fields with new values
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setStartDateTime(request.getStartDateTime());
        event.setEndDateTime(request.getEndDateTime());
        event.setLocation(request.getLocation());
        event.setCategory(request.getCategory());
        event.setPriority(request.getPriority());
        event.setStatus(request.getStatus());

        // Save the updated event
        Event updatedEvent = eventRepository.save(event);

        return mapToResponse(updatedEvent);
    }

    /**
     * Delete an event for the authenticated user.
     * Verifies ownership before deleting.
     */
    public void deleteEvent(Long id, String email) {
        User user = getUser(email);

        // Find the event by ID
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));

        // Verify that the event belongs to the authenticated user
        if (!event.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Event not found with id: " + id);
        }

        // Delete the event from the database
        eventRepository.delete(event);
    }

    // ==================== Private Helper Methods ====================

    /**
     * Convert an Event entity to an EventResponse DTO.
     */
    private EventResponse mapToResponse(Event event) {
        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getStartDateTime(),
                event.getEndDateTime(),
                event.getLocation(),
                event.getCategory(),
                event.getPriority(),
                event.getStatus(),
                event.getCreatedAt()
        );
    }

    /**
     * Get the User entity by email.
     * Throws ResourceNotFoundException if the user is not found.
     */
    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
}
