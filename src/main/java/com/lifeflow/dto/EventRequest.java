package com.lifeflow.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.lifeflow.enums.Category;
import com.lifeflow.enums.Priority;
import com.lifeflow.enums.Status;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * DTO for creating or updating an event.
 * Contains validated fields matching the Event entity.
 */
@Data
public class EventRequest {

    // Event title - must not be blank
    @NotBlank
    private String title;

    // Optional event description
    private String description;

    // Event start date and time - required
    @NotNull
    private LocalDateTime startDateTime;

    // Event end date and time - required
    @NotNull
    private LocalDateTime endDateTime;

    // Optional event location
    private String location;

    // Event category (WORK, STUDY, PERSONAL, HEALTH, FINANCE, TRAVEL) - required
    @NotNull
    private Category category;

    // Event priority (LOW, MEDIUM, HIGH) - required
    @NotNull
    private Priority priority;

    // Event status (UPCOMING, COMPLETED, CANCELLED) - required
    @NotNull
    private Status status;

    // Optional private flag - when true, sensitive fields are AES-256-GCM encrypted at rest
    @JsonProperty("isPrivate")
    private boolean isPrivate = false;

    // Optional email reminder lead time in minutes (null = no reminder, 15, 60, 1440)
    private Integer reminderMinutesBefore;
}
