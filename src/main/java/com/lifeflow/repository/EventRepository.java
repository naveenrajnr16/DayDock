package com.lifeflow.repository;

import com.lifeflow.entity.Event;
import com.lifeflow.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Event entity.
 * Includes custom query methods for user-scoped operations.
 */
@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Get all events belonging to a specific user
    List<Event> findAllByUserId(Long userId);

    // Count events by user and status (used for dashboard statistics)
    long countByUserIdAndStatus(Long userId, Status status);

    // Count total events for a user
    long countByUserId(Long userId);
}
