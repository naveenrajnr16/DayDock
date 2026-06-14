package com.lifeflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Dashboard summary DTO - aggregates key statistics for the user.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    private long totalEvents;
    private long upcomingEvents;
    private long completedEvents;
    private long cancelledEvents;
    private long totalMilestones;
}
