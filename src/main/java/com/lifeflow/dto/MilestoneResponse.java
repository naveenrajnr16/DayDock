package com.lifeflow.dto;

import com.lifeflow.enums.Category;
import com.lifeflow.enums.Status;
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

    private Long id;
    private String title;
    private String description;
    private LocalDate startDate;
    private Category category;
    private Integer progress;
    private Status status;
    private LocalDateTime createdAt;
}
