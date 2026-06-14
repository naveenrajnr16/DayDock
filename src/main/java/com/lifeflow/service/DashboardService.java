package com.lifeflow.service;

import com.lifeflow.dto.DashboardResponse;
import com.lifeflow.entity.User;
import com.lifeflow.enums.Status;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.EventRepository;
import com.lifeflow.repository.MilestoneRepository;
import com.lifeflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * Service class for dashboard statistics.
 * Aggregates event and milestone counts for the authenticated user.
 */
@Service
public class DashboardService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private MilestoneRepository milestoneRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Get dashboard statistics for the authenticated user.
     */
    public DashboardResponse getDashboardData(String email) {
        // Find the user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Long userId = user.getId();

        // Aggregate statistics
        long totalEvents = eventRepository.countByUserId(userId);
        long upcomingEvents = eventRepository.countByUserIdAndStatus(userId, Status.UPCOMING);
        long completedEvents = eventRepository.countByUserIdAndStatus(userId, Status.COMPLETED);
        long cancelledEvents = eventRepository.countByUserIdAndStatus(userId, Status.CANCELLED);
        long totalMilestones = milestoneRepository.countByUserId(userId);

        return new DashboardResponse(totalEvents, upcomingEvents, completedEvents, cancelledEvents, totalMilestones);
    }
}
