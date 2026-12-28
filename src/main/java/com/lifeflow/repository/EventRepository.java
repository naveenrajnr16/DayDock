package com.lifeflow.repository;

import com.lifeflow.entity.Event;
import com.lifeflow.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Repository for Event entity.
 * Includes user-scoped queries and TiDB/MySQL-compatible reminder polling.
 */
@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findAllByUserId(Long userId);

    long countByUserIdAndStatus(Long userId, Status status);

    long countByUserId(Long userId);

    /**
     * Fetches upcoming events with reminders enabled that have not been sent yet.
     * Uses JOIN FETCH e.user so the scheduler can safely access owner email outside a web request.
     */
    @Query("SELECT e FROM Event e JOIN FETCH e.user " +
           "WHERE e.reminderSent = false " +
           "AND e.reminderMinutesBefore IS NOT NULL " +
           "AND e.status = :status " +
           "AND e.startDateTime > :now")
    List<Event> findPendingReminderEvents(@Param("status") Status status, @Param("now") LocalDateTime now);
}
