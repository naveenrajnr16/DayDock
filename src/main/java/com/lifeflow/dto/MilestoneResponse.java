package com.lifeflow.dto;

import com.lifeflow.enums.Category;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * DTO for returning milestone data to the client.
 * Excludes the User object to avoid circular references during serialization.
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MilestoneResponse {

    // Unique milestone identifier
    private Long id;

    // Milestone title
    private String title;

    // Milestone description
    private String description;

    // Milestone start date
    private LocalDate startDate;

    // Milestone category
    private Category category;

    // Timestamp when the milestone was created
    private LocalDateTime createdAt;
}
