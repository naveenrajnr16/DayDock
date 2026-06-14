package com.lifeflow.controller;

import com.lifeflow.dto.ApiResponse;
import com.lifeflow.dto.EventRequest;
import com.lifeflow.dto.EventResponse;
import com.lifeflow.service.EventService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for event management endpoints.
 * All endpoints require JWT authentication.
 */
@RestController
@RequestMapping("/api/events")
@Tag(name = "Events", description = "Event management endpoints")
public class EventController {

    @Autowired
    private EventService eventService;

    /**
     * Get all events for the authenticated user.
     * GET /api/events
     */
    @GetMapping
    @Operation(summary = "Get all events for the authenticated user")
    public ResponseEntity<ApiResponse<List<EventResponse>>> getAllEvents(Authentication authentication) {
        String email = authentication.getName();
        List<EventResponse> events = eventService.getAllEvents(email);
        return ResponseEntity.ok(ApiResponse.success("Events retrieved successfully", events));
    }

    /**
     * Get a specific event by ID.
     * GET /api/events/{id}
     */
    @GetMapping("/{id}")
    @Operation(summary = "Get an event by ID")
    public ResponseEntity<ApiResponse<EventResponse>> getEventById(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        EventResponse event = eventService.getEventById(id, email);
        return ResponseEntity.ok(ApiResponse.success("Event retrieved successfully", event));
    }

    /**
     * Create a new event.
     * POST /api/events
     */
    @PostMapping
    @Operation(summary = "Create a new event")
    public ResponseEntity<ApiResponse<EventResponse>> createEvent(@Valid @RequestBody EventRequest request, Authentication authentication) {
        String email = authentication.getName();
        EventResponse event = eventService.createEvent(request, email);
        return new ResponseEntity<>(ApiResponse.success("Event created successfully", event), HttpStatus.CREATED);
    }

    /**
     * Update an existing event.
     * PUT /api/events/{id}
     */
    @PutMapping("/{id}")
    @Operation(summary = "Update an existing event")
    public ResponseEntity<ApiResponse<EventResponse>> updateEvent(@PathVariable Long id, @Valid @RequestBody EventRequest request, Authentication authentication) {
        String email = authentication.getName();
        EventResponse event = eventService.updateEvent(id, request, email);
        return ResponseEntity.ok(ApiResponse.success("Event updated successfully", event));
    }

    /**
     * Delete an event.
     * DELETE /api/events/{id}
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete an event")
    public ResponseEntity<ApiResponse<Void>> deleteEvent(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        eventService.deleteEvent(id, email);
        return ResponseEntity.ok(ApiResponse.success("Event deleted successfully", null));
    }
}
