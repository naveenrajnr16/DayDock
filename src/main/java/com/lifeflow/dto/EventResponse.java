package com.lifeflow.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.lifeflow.enums.Category;
import com.lifeflow.enums.Priority;
import com.lifeflow.enums.Status;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * DTO for returning event data to the client.
 * Excludes the User object to avoid circular references during serialization.
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class EventResponse {

    // Unique event identifier
    private Long id;

    // Event title
    private String title;

    // Event description
    private String description;

    // Event start date and time
    private LocalDateTime startDateTime;

    // Event end date and time
    private LocalDateTime endDateTime;

    // Event location
    private String location;

    // Event category
    private Category category;

    // Event priority
    private Priority priority;

    // Event status
    private Status status;

    // Whether the event is marked private (encrypted at rest)
    @JsonProperty("isPrivate")
    private boolean isPrivate;

    // Reminder lead time in minutes (null if disabled)
    private Integer reminderMinutesBefore;

    // Whether the reminder email has already been dispatched
    private Boolean reminderSent;

    // Timestamp when the event was created
    private LocalDateTime createdAt;
}
