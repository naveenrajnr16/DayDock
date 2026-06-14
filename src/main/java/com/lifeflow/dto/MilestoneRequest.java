package com.lifeflow.dto;

import com.lifeflow.enums.Category;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

/**
 * DTO for creating or updating a milestone.
 * Contains validated fields matching the Milestone entity.
 */
@Data
public class MilestoneRequest {

    // Milestone title - must not be blank
    @NotBlank
    private String title;

    // Optional milestone description
    private String description;

    // Milestone start date - required
    @NotNull
    private LocalDate startDate;

    // Milestone category (WORK, STUDY, PERSONAL, HEALTH, FINANCE, TRAVEL) - required
    @NotNull
    private Category category;
}
